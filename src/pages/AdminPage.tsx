import React, { useEffect, useState } from 'react';
import { Users, MessageSquare, TrendingUp, Settings } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { supabase } from '../lib/supabase';

interface Lead {
  id: string;
  name?: string;
  email?: string;
  created_at?: string;
}

interface ChatMessage {
  content?: string;
  role?: string;
  created_at?: string;
}

interface LeadsPerDay {
  day: string;
  count: number;
  formatted_date: string;
}

const AdminPage = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [leadsChartData, setLeadsChartData] = useState<LeadsPerDay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messagesError, setMessagesError] = useState<string | null>(null);
  const [chartError, setChartError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('leads')
          .select('id, name, email, created_at')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching leads:', error);
          setError('Failed to load leads');
          return;
        }

        setLeads(data || []);
      } catch (err) {
        console.error('Unexpected error:', err);
        setError('An unexpected error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeads();

    const fetchMessages = async () => {
      try {
        setMessagesLoading(true);
        const { data, error } = await supabase
          .from('chat_messages')
          .select('content, role, created_at')
          .order('created_at', { ascending: false })
          .limit(10);

        if (error) {
          console.error('Error fetching messages:', error);
          setMessagesError('Failed to load messages');
          return;
        }

        setMessages(data || []);
      } catch (err) {
        console.error('Unexpected error:', err);
        setMessagesError('An unexpected error occurred');
      } finally {
        setMessagesLoading(false);
      }
    };

    fetchMessages();

    const fetchLeadsChartData = async () => {
      try {
        setChartLoading(true);
        const { data, error } = await supabase
          .from('leads')
          .select('created_at')
          .gte('created_at', new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString())
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error fetching leads chart data:', error);
          setChartError('Failed to load chart data');
          return;
        }

        // Process data to group by day
        const dailyData: { [key: string]: number } = {};
        
        // Initialize last 14 days with 0 counts
        for (let i = 13; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dayKey = date.toISOString().split('T')[0];
          dailyData[dayKey] = 0;
        }

        // Count leads per day
        data?.forEach(lead => {
          if (lead.created_at) {
            const dayKey = lead.created_at.split('T')[0];
            if (dailyData.hasOwnProperty(dayKey)) {
              dailyData[dayKey]++;
            }
          }
        });

        // Convert to chart format
        const chartData = Object.entries(dailyData).map(([day, count]) => ({
          day,
          count,
          formatted_date: new Date(day).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
          })
        }));

        setLeadsChartData(chartData);
      } catch (err) {
        console.error('Unexpected error:', err);
        setChartError('An unexpected error occurred');
      } finally {
        setChartLoading(false);
      }
    };

    fetchLeadsChartData();
  }, []);

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Admin
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Dashboard</span>
          </h1>
          <p className="text-xl text-slate-600">
            Manage your automation business from this central dashboard.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">{leads.length}</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Total Leads</h3>
            <p className="text-slate-600 text-sm">Active prospects</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">156</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Chat Messages</h3>
            <p className="text-slate-600 text-sm">Total conversations</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">89%</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Conversion Rate</h3>
            <p className="text-slate-600 text-sm">Lead to customer</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Settings className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">12</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Active Automations</h3>
            <p className="text-slate-600 text-sm">Running workflows</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Leads Analytics Chart */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">Leads Analytics</h2>
              <p className="text-slate-600 text-sm mt-1">Daily lead generation over the last 14 days</p>
            </div>

            {chartLoading ? (
              <div className="p-8 text-center">
                <div className="inline-flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-slate-600">Loading chart...</span>
                </div>
              </div>
            ) : chartError ? (
              <div className="p-8 text-center">
                <p className="text-red-600">{chartError}</p>
              </div>
            ) : (
              <div className="p-6">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={leadsChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis 
                        dataKey="formatted_date" 
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                      />
                      <YAxis 
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: '#1e293b',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                        labelStyle={{ color: '#94a3b8' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Recent Messages */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">Recent Messages</h2>
              <p className="text-slate-600 text-sm mt-1">Latest 10 chat messages from all conversations</p>
            </div>

            {messagesLoading ? (
              <div className="p-8 text-center">
                <div className="inline-flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-slate-600">Loading messages...</span>
                </div>
              </div>
            ) : messagesError ? (
              <div className="p-8 text-center">
                <p className="text-red-600">{messagesError}</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-slate-600">No messages found</p>
              </div>
            ) : (
              <div className="p-6">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200"
                    >
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        message.role === 'user' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {message.role === 'user' ? 'U' : 'A'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`text-sm font-medium ${
                            message.role === 'user' ? 'text-blue-700' : 'text-green-700'
                          }`}>
                            [{message.role || 'unknown'}]
                          </span>
                          <span className="text-xs text-slate-500">
                            {formatDate(message.created_at)}
                          </span>
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed break-words">
                          {message.content || 'No content'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Leads Table */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">All Leads</h2>
              <p className="text-slate-600 text-sm mt-1">Manage and track your leads</p>
            </div>

            {isLoading ? (
              <div className="p-8 text-center">
                <div className="inline-flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-slate-600">Loading leads...</span>
                </div>
              </div>
            ) : error ? (
              <div className="p-8 text-center">
                <p className="text-red-600">{error}</p>
              </div>
            ) : leads.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-slate-600">No leads found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Created At
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">
                            {lead.name || 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-600">
                            {lead.email || 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-600">
                            {formatDate(lead.created_at)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;