'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const { error } = await supabaseBrowser().auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      return;
    }

    router.push('/admin/dashboard');
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#081849] px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 rounded-[2rem] bg-[#213885] p-8 shadow-2xl text-white"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ECDFD2]">
            Admin Access
          </p>
          <h1 className="mt-3 text-3xl font-black text-white">
            Portfolio CMS Login
          </h1>
        </div>

        <input
          className="w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white placeholder-[#CCCACC] outline-none focus:border-[#ECDFD2]"
          type="email"
          placeholder="Admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white placeholder-[#CCCACC] outline-none focus:border-[#ECDFD2]"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className="text-sm text-red-400">{error}</p> : null}

        <button className="w-full rounded-2xl bg-[#893172] px-4 py-3 font-semibold text-white transition hover:bg-[#5F3475]">
          Sign in
        </button>
      </form>
    </main>
  );
}