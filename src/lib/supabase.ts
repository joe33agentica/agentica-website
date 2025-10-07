import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types based on your schema
export interface Profile {
  id: string;
  auth_uid?: string;
  email?: string;
  display_name?: string;
  is_admin?: boolean;
  created_at?: string;
}

export interface Lead {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  source?: string;
  metadata?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
}

export interface ChatMessage {
  id: string;
  lead_id?: string;
  role?: string;
  content?: string;
  extras?: Record<string, any>;
  created_at?: string;
}

// Helper functions for database operations
export const createLead = async (leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('leads')
    .insert([leadData])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const createChatMessage = async (messageData: Omit<ChatMessage, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert([messageData])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getLeadByEmail = async (email: string) => {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('email', email)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "not found"
  return data;
};

export const getChatMessagesByLeadId = async (leadId: string) => {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data;
};