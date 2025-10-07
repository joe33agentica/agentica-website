import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { supabase, createLead, createChatMessage, getLeadByEmail } from '../lib/supabase';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface WebhookResponse {
  output?: string;
  response?: string;
  message?: string;
  text?: string;
  [key: string]: any;
}

const WEBHOOK_URL = 'https://joefreetrial.app.n8n.cloud/webhook/72c938b0-853c-4458-b7a0-343d958856db';

const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Memoized scroll function
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Auto-scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Generate session ID once and reuse
  const sessionId = useRef<string>(`web-chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      ...message
    };
    setMessages(prev => [...prev, newMessage]);
    
    // Store message in database if we have a lead ID
    if (leadId) {
      createChatMessage({
        lead_id: leadId,
        role: message.sender === 'user' ? 'user' : 'assistant',
        content: message.text,
        extras: {
          sessionId: sessionId.current,
          timestamp: new Date().toISOString()
        }
      }).catch(error => {
        console.error('Failed to store message in database:', error);
      });
    }
  }, [leadId]);

  const sendMessage = useCallback(async () => {
    if (!inputMessage.trim() || isLoading) return;

    const currentMessage = inputMessage.trim();
    
    // Add user message immediately
    addMessage({
      text: currentMessage,
      sender: 'user'
    });

    // Clear input
    setInputMessage('');
    setIsLoading(true);

    try {
      // Try to extract email from message for lead tracking
      const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
      const emailMatch = currentMessage.match(emailRegex);
      
      if (emailMatch && !leadId) {
        try {
          const email = emailMatch[0];
          let lead = await getLeadByEmail(email);
          
          if (!lead) {
            // Create new lead
            lead = await createLead({
              email,
              source: 'website_chat',
              metadata: {
                sessionId: sessionId.current,
                userAgent: navigator.userAgent,
                url: window.location.href,
                firstMessage: currentMessage
              }
            });
          }
          
          setLeadId(lead.id);
        } catch (dbError) {
          console.error('Database error:', dbError);
          // Continue with chat even if database fails
        }
      }

      const requestPayload = {
        message: currentMessage,
        timestamp: new Date().toISOString(),
        sessionId: sessionId.current,
        userAgent: navigator.userAgent,
        url: window.location.href,
        leadId: leadId
      };

      console.log('🚀 Sending to webhook:', {
        url: WEBHOOK_URL,
        payload: requestPayload
      });

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json, text/plain, */*',
        },
        body: JSON.stringify(requestPayload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      console.log('📡 Response received:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        ok: response.ok
      });

      let botResponseText: string;

      if (response.ok) {
        // Get response as text first to avoid stream consumption issues
        const responseText = await response.text();
        console.log('📄 Raw response:', responseText);
        
        if (responseText.trim()) {
          try {
            // Try to parse as JSON
            const parsedData: WebhookResponse = JSON.parse(responseText);
            console.log('✅ Parsed JSON:', parsedData);
            
            // Extract message from various possible response formats
            botResponseText = 
              parsedData.output ||
              parsedData.response ||
              parsedData.message ||
              parsedData.text ||
              responseText ||
              'Thank you for your message!';
              
          } catch (parseError) {
            console.log('⚠️ Not JSON, using as text');
            botResponseText = responseText;
          }
        } else {
          botResponseText = 'I received your message but couldn\'t generate a response. Please try again.';
        }
      } else {
        // Handle HTTP errors
        let errorText = '';
        try {
          errorText = await response.text();
        } catch {
          errorText = 'Unknown error';
        }
        
        console.error('❌ HTTP Error:', {
          status: response.status,
          statusText: response.statusText,
          errorText
        });

        botResponseText = `Server error (${response.status}). Please try again later.`;
      }

      // Add bot response
      addMessage({
        text: botResponseText,
        sender: 'bot'
      });

    } catch (error) {
      console.error('💥 Request failed:', error);
      
      let errorMessage = 'Unable to send message. ';

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          errorMessage = 'Request timed out. Please try again.';
        } else if (error.message.includes('Failed to fetch')) {
          errorMessage = 'Connection failed. This might be a network issue or CORS problem.';
        } else if (error.message.includes('NetworkError')) {
          errorMessage = 'Network error. Please check your internet connection.';
        } else {
          errorMessage += `Error: ${error.message}`;
        }
      } else {
        errorMessage += 'Unknown error occurred.';
      }

      addMessage({
        text: errorMessage,
        sender: 'bot'
      });
    } finally {
      setIsLoading(false);
    }
  }, [inputMessage, isLoading, addMessage, leadId]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }, [sendMessage]);

  const toggleWidget = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 font-sans">
      {/* Chat Toggle Button */}
      <button
        onClick={toggleWidget}
        className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-full p-3 shadow-lg transition-all duration-200 ease-in-out hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <div className="transition-transform duration-200 ease-in-out">
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img 
                src="/bot.png" 
                alt="Chat Bot" 
                className="w-8 h-8 rounded-full bg-white/10 p-1"
              />
              <div>
                <h3 className="font-semibold text-sm">Chat Support</h3>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-blue-100">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={toggleWidget}
              className="text-white hover:text-gray-200 transition-colors duration-150"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-150`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[85%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                  }`}
                >
                  {/* Message Bubble */}
                  <div
                    className={`px-3 py-2 rounded-2xl max-w-full break-words ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.text}
                    </p>
                    <div className={`text-xs mt-1 opacity-70 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start animate-in slide-in-from-bottom-2 fade-in duration-150">
                <div className="bg-white border border-gray-200 px-3 py-2 rounded-2xl rounded-bl-md shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex space-x-2 items-end">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-150"
                  disabled={isLoading}
                  maxLength={1000}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl p-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
            
            {/* Character count */}
            {inputMessage.length > 800 && (
              <div className="text-xs text-gray-500 mt-1 text-right">
                {inputMessage.length}/1000
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;