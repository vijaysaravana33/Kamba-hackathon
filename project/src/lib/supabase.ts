import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type SchoolInfo = {
  id: string;
  name: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  established_year: number;
  logo_url: string;
  hero_image_url: string;
  created_at: string;
  updated_at: string;
};

export type Academic = {
  id: string;
  title: string;
  description: string;
  grade_level: string;
  curriculum: string;
  image_url: string;
  order_position: number;
  created_at: string;
  updated_at: string;
};

export type Faculty = {
  id: string;
  name: string;
  title: string;
  department: string;
  bio: string;
  email: string;
  phone: string;
  image_url: string;
  order_position: number;
  created_at: string;
  updated_at: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  image_url: string;
  attendee_count: number;
  created_at: string;
  updated_at: string;
};

export type Gallery = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  order_position: number;
  created_at: string;
  updated_at: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
  phone: string;
};
