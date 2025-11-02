/*
  # School Website Database Schema

  Complete schema for a modern school website with academics, faculty, events, gallery, and contact management.

  1. New Tables
    - `academics`: School academic programs and courses
    - `faculty`: Faculty members with profiles
    - `events`: School events and announcements
    - `gallery`: Photo gallery with images
    - `contact_messages`: Contact form submissions
    - `school_info`: General school information

  2. Security
    - RLS enabled on all tables
    - Public read access for most data
    - Protected write access with proper policies
*/

-- School Information Table
CREATE TABLE IF NOT EXISTS school_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Modern School',
  description text,
  phone text,
  email text,
  address text,
  website text,
  established_year integer,
  logo_url text,
  hero_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Academic Programs Table
CREATE TABLE IF NOT EXISTS academics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  grade_level text,
  curriculum text,
  image_url text,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Faculty Table
CREATE TABLE IF NOT EXISTS faculty (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  department text,
  bio text,
  email text,
  phone text,
  image_url text,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Events Table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  date timestamptz NOT NULL,
  location text,
  category text,
  image_url text,
  attendee_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Gallery Table
CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text DEFAULT '',
  category text,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  phone text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE school_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE academics ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- School Info Policies
CREATE POLICY "School info is publicly readable"
  ON school_info FOR SELECT
  TO anon, authenticated
  USING (true);

-- Academics Policies
CREATE POLICY "Academics are publicly readable"
  ON academics FOR SELECT
  TO anon, authenticated
  USING (true);

-- Faculty Policies
CREATE POLICY "Faculty are publicly readable"
  ON faculty FOR SELECT
  TO anon, authenticated
  USING (true);

-- Events Policies
CREATE POLICY "Events are publicly readable"
  ON events FOR SELECT
  TO anon, authenticated
  USING (true);

-- Gallery Policies
CREATE POLICY "Gallery is publicly readable"
  ON gallery FOR SELECT
  TO anon, authenticated
  USING (true);

-- Contact Messages Policies
CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Contact messages are readable"
  ON contact_messages FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert sample data
INSERT INTO school_info (name, description, phone, email, address, website, established_year) VALUES
  ('Prestige Academy', 'A leading institution dedicated to excellence in education and holistic development of students.', '+1-800-123-4567', 'info@prestigeacademy.edu', '123 Education Lane, Knowledge City, KC 12345', 'www.prestigeacademy.edu', 1995);

INSERT INTO academics (title, description, grade_level, curriculum, order_position) VALUES
  ('Primary School', 'Foundation education focusing on core subjects and creative development', 'Grades 1-5', 'CBSE', 0),
  ('Secondary School', 'Comprehensive education with specialized subjects and skill development', 'Grades 6-8', 'CBSE', 1),
  ('Senior Secondary', 'Advanced learning with multiple stream options for career preparation', 'Grades 9-12', 'CBSE', 2),
  ('STEM Program', 'Specialized program emphasizing Science, Technology, Engineering, and Mathematics', 'Grades 9-12', 'Advanced STEM', 3);

INSERT INTO faculty (name, title, department, bio, email, order_position) VALUES
  ('Dr. Rajesh Kumar', 'Principal', 'Administration', 'Experienced educator with 20+ years in educational leadership', 'rajesh.kumar@prestigeacademy.edu', 0),
  ('Prof. Anjali Singh', 'Head of Science', 'Science Department', 'Expert in Physics and laboratory-based learning', 'anjali.singh@prestigeacademy.edu', 1),
  ('Mr. Vikram Sharma', 'Mathematics Lead', 'Mathematics Department', 'Specialized in advanced mathematics and problem-solving techniques', 'vikram.sharma@prestigeacademy.edu', 2),
  ('Ms. Priya Verma', 'English Coordinator', 'Languages Department', 'Passionate about literature and language proficiency', 'priya.verma@prestigeacademy.edu', 3);

INSERT INTO events (title, description, date, location, category) VALUES
  ('Annual Sports Day', 'Celebrating athletic excellence with inter-house competitions', now() + interval '30 days', 'Main Sports Ground', 'Sports'),
  ('Science Exhibition', 'Student-led projects showcasing innovative scientific concepts', now() + interval '45 days', 'Science Block', 'Academic'),
  ('Cultural Festival', 'Celebrating diverse cultures through performances and traditions', now() + interval '60 days', 'Main Auditorium', 'Cultural'),
  ('Parent-Teacher Conference', 'Interactive session between parents and educators', now() + interval '20 days', 'School Campus', 'Academic');

INSERT INTO gallery (title, description, category, order_position) VALUES
  ('School Campus', 'Beautiful views of our modern campus facilities', 'Campus', 0),
  ('Sports Event', 'Students participating in athletic competitions', 'Sports', 1),
  ('Laboratory', 'State-of-the-art science and technology labs', 'Facilities', 2),
  ('Classroom', 'Interactive learning environment with modern amenities', 'Facilities', 3);