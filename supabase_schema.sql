create extension if not exists "pgcrypto";

create table if not exists portfolio_content (
  id uuid primary key default gen_random_uuid(),
  section text not null,
  title text not null,
  subtitle text,
  description text,
  start_date text,
  end_date text,
  sort_order int not null default 1,
  is_featured boolean default false,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger portfolio_content_updated_at
before update on portfolio_content
for each row
execute function update_updated_at_column();

insert into portfolio_content (section, title, subtitle, description, sort_order, metadata)
values
('hero', 'Pamel Das', 'EEE student pursuing scholarship-focused higher studies abroad', 'Emerging engineering student with strong leadership experience, communication ability, and a profile designed for research, graduate applications, and fully funded academic opportunities.', 1, '{"imageUrl":"/hero-portrait.png"}'),
('about', 'About', '', 'Motivated Electrical and Electronic Engineering student blending academic discipline with leadership, administration, and community-building experience. Building a polished portfolio for graduate study, professor outreach, and competitive scholarship applications.', 1, '{}'),
('education', 'B.Sc. in Electrical & Electronic Engineering (EEE)', 'Current degree', 'Add university name, expected graduation, CGPA, and research interests from admin panel.', 1, '{}'),
('education', 'Higher Secondary Certification', 'Science | Chattogram College | GPA: 5.0 / 5.0', 'Strong science foundation with excellent academic performance.', 2, '{}'),
('education', 'Secondary School Certification', 'Science | Chattogram Govt. High School | GPA: 5.0 / 5.0', 'Consistent academic achievement from school level.', 3, '{}'),
('experience', 'Administrative Assistant', 'Eflyers', 'Supported administrative operations, client communication, reporting updates, and a more organized working environment.', 1, '{}'),
('experience', 'Founder & Admin', 'Save Bangladesh Football', 'Built and managed a football-focused platform in Bangladesh, strengthening communication, presentation, organization, and coordination skills.', 2, '{}'),
('leadership', 'Vice-President', 'Chattogram Student Forum, CUET', 'Helps strengthen engagement, collaboration, and student community building for students from Chattogram.', 1, '{}'),
('leadership', 'Vice-President', 'IEEE, CUET SB', 'Contributes to student leadership, event planning, communication, and coordination within the engineering community.', 2, '{}'),
('skills', 'Machine Learning', '', '', 1, '{}'),
('skills', 'SQL', '', '', 2, '{}'),
('skills', 'MATLAB', '', '', 3, '{}'),
('skills', 'Leadership', '', '', 4, '{}'),
('skills', 'Effective Communication', '', '', 5, '{}'),
('skills', 'Digital Marketing', '', '', 6, '{}'),
('languages', 'English', 'Fluent', '', 1, '{}'),
('languages', 'Bangla', 'Fluent', '', 2, '{}'),
('languages', 'Hindi/Urdu', 'Fluent', '', 3, '{}'),
('languages', 'Spanish', 'Basic', '', 4, '{}'),
('contact', 'Contact', '', '', 1, '{"phone":"01806-403961","email":"pameldas212@gmail.com","address":"Bankers by Lane, Chandgaon, Chattogram"}');
