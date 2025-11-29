-- Create employees table with all required fields
CREATE TABLE IF NOT EXISTS public.employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  age INTEGER NOT NULL CHECK (age >= 18 AND age <= 100),
  class TEXT NOT NULL,
  subjects TEXT[] NOT NULL DEFAULT '{}',
  attendance DECIMAL(5,2) NOT NULL DEFAULT 0.00 CHECK (attendance >= 0 AND attendance <= 100),
  department TEXT NOT NULL,
  position TEXT NOT NULL,
  phone TEXT,
  hire_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for now (public access for the demo)
CREATE POLICY "Allow public read access to employees"
  ON public.employees FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to employees"
  ON public.employees FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update access to employees"
  ON public.employees FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete access to employees"
  ON public.employees FOR DELETE
  USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample employee data
INSERT INTO public.employees (name, email, age, class, subjects, attendance, department, position, phone, hire_date) VALUES
  ('Sarah Johnson', 'sarah.johnson@company.com', 32, 'Senior', ARRAY['Mathematics', 'Statistics', 'Data Analysis'], 95.5, 'Analytics', 'Data Scientist', '+1-555-0101', '2020-03-15'),
  ('Michael Chen', 'michael.chen@company.com', 28, 'Mid', ARRAY['JavaScript', 'React', 'Node.js'], 92.3, 'Engineering', 'Full Stack Developer', '+1-555-0102', '2021-06-20'),
  ('Emily Rodriguez', 'emily.rodriguez@company.com', 35, 'Senior', ARRAY['Product Strategy', 'UX Research', 'Agile'], 98.1, 'Product', 'Product Manager', '+1-555-0103', '2019-01-10'),
  ('James Wilson', 'james.wilson@company.com', 29, 'Mid', ARRAY['Python', 'Machine Learning', 'TensorFlow'], 89.7, 'Engineering', 'ML Engineer', '+1-555-0104', '2021-09-05'),
  ('Olivia Brown', 'olivia.brown@company.com', 31, 'Senior', ARRAY['Design Systems', 'Figma', 'User Research'], 96.8, 'Design', 'Senior Designer', '+1-555-0105', '2020-07-12'),
  ('David Kim', 'david.kim@company.com', 26, 'Junior', ARRAY['Java', 'Spring Boot', 'PostgreSQL'], 87.4, 'Engineering', 'Backend Developer', '+1-555-0106', '2022-11-01'),
  ('Sophia Martinez', 'sophia.martinez@company.com', 33, 'Senior', ARRAY['Marketing Strategy', 'SEO', 'Content'], 94.2, 'Marketing', 'Marketing Lead', '+1-555-0107', '2019-08-22'),
  ('Ryan Thompson', 'ryan.thompson@company.com', 27, 'Mid', ARRAY['TypeScript', 'Vue.js', 'CSS'], 91.6, 'Engineering', 'Frontend Developer', '+1-555-0108', '2022-02-14'),
  ('Isabella Garcia', 'isabella.garcia@company.com', 30, 'Mid', ARRAY['Financial Analysis', 'Excel', 'SQL'], 93.9, 'Finance', 'Financial Analyst', '+1-555-0109', '2020-10-30'),
  ('Lucas Anderson', 'lucas.anderson@company.com', 34, 'Senior', ARRAY['Cloud Architecture', 'AWS', 'DevOps'], 97.3, 'Engineering', 'DevOps Lead', '+1-555-0110', '2018-12-05'),
  ('Ava Lee', 'ava.lee@company.com', 25, 'Junior', ARRAY['Graphic Design', 'Illustrator', 'Photoshop'], 88.5, 'Design', 'Junior Designer', '+1-555-0111', '2023-03-20'),
  ('Ethan Taylor', 'ethan.taylor@company.com', 29, 'Mid', ARRAY['Sales Strategy', 'CRM', 'Negotiation'], 90.1, 'Sales', 'Account Executive', '+1-555-0112', '2021-05-18')