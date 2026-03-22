import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pamel Das | Research Portfolio',
  description: 'Scholarship-focused academic portfolio built with Next.js and Supabase.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#081849]">{children}</body>
    </html>
  );
}