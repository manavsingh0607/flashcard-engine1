'use client';

import { type CSSProperties, FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Instrument_Serif, Inter } from 'next/font/google';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/use-api';
import { useAuthStore } from '../store/use-app-store';

type Props = {
  mode: 'login' | 'register';
};

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  weight: '400',
  variable: '--font-display',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export function AuthForm({ mode }: Props) {
  const router = useRouter();
  const { login, register } = useAuth();
  const token = useAuthStore((state) => state.token);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const mutation = mode === 'login' ? login : register;

  useEffect(() => {
    if (hasHydrated && token) {
      router.replace('/dashboard');
    }
  }, [hasHydrated, router, token]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await mutation.mutateAsync({ email, password });
      router.replace('/dashboard');
    } catch {
      // Error state is surfaced by React Query through mutation.error.
    }
  }

  const isLogin = mode === 'login';
  const themeVariables = {
    '--fm-white': '#FFFFFF',
    '--fm-bg': '#FAFAF8',
    '--fm-bg-soft': '#F5F3EF',
    '--fm-surface': '#F8F6F2',
    '--fm-text': '#0D0D0D',
    '--fm-text-soft': '#1A1A1A',
    '--fm-muted': '#5E5A57',
    '--fm-line': '#E8E3DA',
    '--fm-indigo': '#5B4FE8',
  } as CSSProperties;

  if (!hasHydrated) {
    return (
      <main
        className={`${instrumentSerif.variable} ${inter.variable} min-h-dvh overflow-hidden bg-[var(--fm-bg)] px-4 py-4 text-[var(--fm-text)] md:px-8 md:py-6`}
        style={themeVariables}
      >
        <div className="mx-auto flex h-[calc(100dvh-2rem)] max-w-6xl items-center justify-center md:h-[calc(100dvh-3rem)]">
          <div className="w-full max-w-[540px] rounded-[32px] border border-[var(--fm-line)] bg-white/95 p-4 shadow-[0_24px_64px_rgba(13,13,13,0.08)] md:p-5">
            <div className="rounded-[28px] border border-[var(--fm-line)] bg-[linear-gradient(180deg,rgba(248,246,242,0.96),rgba(244,241,235,0.98))] p-5 md:p-6">
              <div className="h-6 w-28 animate-pulse rounded-full bg-[var(--fm-line)]" />
              <div className="mt-6 h-12 w-3/4 animate-pulse rounded-3xl bg-[var(--fm-line)]/80" />
              <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-[var(--fm-line)]/70" />
              <div className="mt-3 h-4 w-5/6 animate-pulse rounded-full bg-[var(--fm-line)]/60" />
              <div className="mt-6 h-12 w-full animate-pulse rounded-2xl bg-[var(--fm-line)]/70" />
              <div className="mt-4 h-12 w-full animate-pulse rounded-2xl bg-[var(--fm-line)]/70" />
              <div className="mt-4 h-14 w-full animate-pulse rounded-full bg-[var(--fm-line)]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className={`${instrumentSerif.variable} ${inter.variable} relative min-h-dvh overflow-hidden bg-[var(--fm-bg)] px-4 py-4 text-[var(--fm-text)] md:px-8 md:py-6`}
      style={themeVariables}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.92),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(91,79,232,0.12),transparent_24%),radial-gradient(circle_at_18%_85%,rgba(245,243,239,0.95),transparent_20%)]" />
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--fm-indigo)]/8 blur-3xl" />

      <div className="relative mx-auto flex h-[calc(100dvh-2rem)] max-w-6xl items-center justify-center md:h-[calc(100dvh-3rem)]">
        <section className="relative flex w-full max-w-[560px] items-center justify-center">
          <div className="w-full max-w-[540px] rounded-[34px] border border-[var(--fm-line)] bg-white/95 p-4 shadow-[0_34px_72px_rgba(13,13,13,0.08)] backdrop-blur md:p-5">
            <div className="rounded-[28px] border border-[var(--fm-line)] bg-[linear-gradient(180deg,rgba(248,246,242,0.96),rgba(244,241,235,0.98))] p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fm-text-soft)]">
                    <Zap className="h-4 w-4 text-[var(--fm-indigo)]" />
                    <span className="font-[var(--font-display)] text-2xl italic">FlashMind</span>
                  </Link>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--fm-indigo)]">
                    {isLogin ? 'Welcome back' : 'Create account'}
                  </p>
                </div>
                <Link
                  href="/"
                  className="rounded-full border border-[var(--fm-line)] bg-white/90 px-4 py-2 text-sm text-[var(--fm-muted)] transition hover:border-[var(--fm-indigo)]/40 hover:text-[var(--fm-text)]"
                >
                  Back to home
                </Link>
              </div>

              <div className="mt-7">
                <h2 className="max-w-md font-[var(--font-display)] text-[2.7rem] leading-[0.98] text-[var(--fm-text)] md:text-[3rem]">
                  {isLogin ? 'Pick up where you left off.' : 'Create your FlashMind workspace.'}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--fm-muted)]">
                  {isLogin
                    ? 'Log in to keep reviewing decks, upload new chapters, and continue your revision rhythm.'
                    : 'Register once to upload PDFs, generate recall-ready flashcards, and track mastery over time.'}
                </p>
              </div>

              <form className="mt-7 grid gap-4" onSubmit={onSubmit}>
                <div className="grid gap-4">
                  <label className="grid gap-2 text-sm font-medium text-[var(--fm-text-soft)]">
                    Email
                    <input
                      className="h-12 rounded-2xl border border-[var(--fm-line)] bg-white px-4 text-base text-[var(--fm-text)] outline-none transition placeholder:text-[var(--fm-muted)]/70 focus:border-[var(--fm-indigo)] focus:ring-4 focus:ring-[var(--fm-indigo)]/10"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-[var(--fm-text-soft)]">
                    Password
                    <input
                      className="h-12 rounded-2xl border border-[var(--fm-line)] bg-white px-4 text-base text-[var(--fm-text)] outline-none transition placeholder:text-[var(--fm-muted)]/70 focus:border-[var(--fm-indigo)] focus:ring-4 focus:ring-[var(--fm-indigo)]/10"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      type="password"
                      minLength={8}
                      placeholder="Minimum 8 characters"
                      required
                    />
                  </label>
                </div>

                {mutation.error ? (
                  <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {mutation.error.message}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#5B4FE8,#6254F3)] px-5 text-base font-semibold text-white shadow-[0_20px_40px_rgba(91,79,232,0.26)] transition hover:translate-y-[-1px] hover:shadow-[0_24px_46px_rgba(91,79,232,0.34)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span>{mutation.isPending ? 'Working...' : isLogin ? 'Log in' : 'Create account'}</span>
                  {!mutation.isPending ? <ArrowRight className="h-4 w-4" /> : null}
                </button>
              </form>

              <p className="mt-6 text-sm text-[var(--fm-muted)]">
                {isLogin ? 'Need an account? ' : 'Already registered? '}
                <Link
                  className="font-semibold text-[var(--fm-indigo)] transition hover:text-[var(--fm-text)]"
                  href={isLogin ? '/register' : '/login'}
                >
                  {isLogin ? 'Register' : 'Log in'}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
