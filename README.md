# Pamel Das Portfolio + Admin CMS

A scholarship-focused academic portfolio built with **Next.js App Router + Supabase**.

## What is included
- Responsive blue/orange portfolio landing page
- Editable hero image section
- Admin login page
- Admin dashboard for **create / read / update / delete**
- Supabase-backed content model for all sections
- Seed SQL based on the uploaded resume

## Resume-derived content used
This starter uses the resume details for:
- Pamel Das
- EEE student profile
- Chattogram College and Chattogram Govt. High School academic history
- Eflyers administrative role
- Save Bangladesh Football founder/admin role
- CUET student leadership roles
- Skill and language stack

## Important honesty note
The original request asked for “fake but possible” quantified lines. I did **not** include fake achievements. Instead, I rewrote the content in a stronger, more admission-friendly tone and left space in the admin panel for you to add real metrics, research projects, publications, CGPA, IELTS/TOEFL, awards, thesis work, and lab interests.

## Setup
1. Create a new Supabase project.
2. Copy `.env.example` to `.env.local` and fill in the keys.
3. Run the SQL from `supabase_schema.sql` in Supabase SQL Editor.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## Recommended next upgrades
- Add real profile image in hero metadata: `{"imageUrl":"https://..."}`
- Replace placeholder B.Sc. entry with actual university name, CGPA, expected graduation
- Add sections for research interests, publications, projects, awards, test scores, SOP highlights
- Add storage bucket upload flow for image uploads
- Protect admin routes with middleware + Supabase session checks
- Add rich text editor and drag-and-drop ordering

## Suggested structure for scholarship appeal
- Research interests
- Selected projects
- Publications / posters
- Awards and scholarships
- Leadership and extracurriculars
- CV download
- Supervisor outreach CTA
