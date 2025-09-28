-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  avatar_url TEXT,
  target_role TEXT,
  experience_level TEXT,
  preferred_location TEXT,
  skills TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create jobs table for real-time job recommendations
CREATE TABLE public.jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  job_type TEXT NOT NULL CHECK (job_type IN ('full-time', 'part-time', 'contract', 'remote')),
  salary TEXT,
  description TEXT,
  requirements TEXT[],
  skills_required TEXT[],
  posted_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user job applications table
CREATE TABLE public.user_job_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'applied' CHECK (status IN ('applied', 'reviewing', 'interview', 'rejected', 'accepted')),
  match_score INTEGER,
  applied_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, job_id)
);

-- Create saved jobs table
CREATE TABLE public.saved_jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  saved_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, job_id)
);

-- Create resume analyses table
CREATE TABLE public.resume_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT,
  overall_score INTEGER NOT NULL DEFAULT 0,
  skills_extracted TEXT[],
  experience_years INTEGER,
  education_level TEXT,
  ai_insights JSONB,
  skill_gaps JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_analyses ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policies for jobs (public read, admin write)
CREATE POLICY "Anyone can view active jobs" ON public.jobs
FOR SELECT USING (is_active = true);

-- Create policies for user applications
CREATE POLICY "Users can view their own applications" ON public.user_job_applications
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own applications" ON public.user_job_applications
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications" ON public.user_job_applications
FOR UPDATE USING (auth.uid() = user_id);

-- Create policies for saved jobs
CREATE POLICY "Users can view their saved jobs" ON public.saved_jobs
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can save jobs" ON public.saved_jobs
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove saved jobs" ON public.saved_jobs
FOR DELETE USING (auth.uid() = user_id);

-- Create policies for resume analyses
CREATE POLICY "Users can view their own resume analyses" ON public.resume_analyses
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own resume analyses" ON public.resume_analyses
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create function to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, email)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  );
  RETURN new;
END;
$$;

-- Create trigger to run function on user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for profiles updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable real-time for job updates
ALTER TABLE public.jobs REPLICA IDENTITY FULL;
ALTER publication supabase_realtime ADD TABLE public.jobs;

-- Enable real-time for applications
ALTER TABLE public.user_job_applications REPLICA IDENTITY FULL;
ALTER publication supabase_realtime ADD TABLE public.user_job_applications;

-- Insert some sample jobs for demonstration
INSERT INTO public.jobs (title, company, location, job_type, salary, description, requirements, skills_required) VALUES
('Senior React Developer', 'TechCorp Inc', 'San Francisco, CA', 'full-time', '$120K - $180K', 
 'We are seeking a Senior React Developer to join our dynamic team and build cutting-edge web applications.',
 ARRAY['5+ years React experience', 'TypeScript proficiency', 'Team leadership experience'],
 ARRAY['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS']),

('Full Stack Engineer', 'StartupXYZ', 'Remote', 'remote', '$100K - $140K',
 'Join our innovative startup to build scalable web applications using modern technologies.',
 ARRAY['3+ years full-stack development', 'React and Node.js experience', 'Cloud deployment'],
 ARRAY['React', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes']),

('Frontend Developer', 'DesignStudio', 'New York, NY', 'full-time', '$85K - $120K',
 'Create beautiful, responsive user interfaces for our client projects using React and modern CSS.',
 ARRAY['2+ years React experience', 'CSS/SCSS expertise', 'Responsive design'],
 ARRAY['React', 'CSS', 'JavaScript', 'Figma', 'Webpack']),

('DevOps Engineer', 'CloudTech Solutions', 'Austin, TX', 'full-time', '$110K - $160K',
 'Manage and optimize our cloud infrastructure while implementing CI/CD pipelines.',
 ARRAY['AWS/Azure experience', 'Docker and Kubernetes', 'CI/CD pipeline setup'],
 ARRAY['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins']),

('Product Manager', 'InnovateLabs', 'Boston, MA', 'full-time', '$130K - $170K',
 'Lead product development initiatives and work closely with engineering and design teams.',
 ARRAY['3+ years product management', 'Agile methodology', 'Data-driven decisions'],
 ARRAY['Product Strategy', 'Agile', 'Analytics', 'User Research', 'Roadmapping']);