import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, Navigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  if (!loading && user && isAdmin) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      navigate('/admin');
    } catch (e) {
      setErr(e.message || 'Something went wrong');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Helmet><title>Admin Login | Uniitic Technolabs</title><meta name="robots" content="noindex" /></Helmet>
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">Admin {mode === 'signup' ? 'Signup' : 'Login'}</h1>
          <p className="text-white/50 text-sm text-center mb-8">
            {mode === 'signup'
              ? 'First time? Sign up with info@uniitictechnolabs.com to auto-become admin.'
              : 'Sign in to manage blog posts and settings.'}
          </p>
          <form onSubmit={submit} className="space-y-4 glass rounded-2xl border border-white/10 p-6">
            <div>
              <label className="block text-white/70 text-sm mb-1.5">Email</label>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1.5">Password</label>
              <input
                type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 text-white focus:border-accent focus:outline-none"
              />
            </div>
            {err && <p className="text-red-400 text-sm">{err}</p>}
            <button
              type="submit" disabled={busy}
              className="w-full py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 disabled:opacity-50"
            >
              {busy ? '…' : mode === 'signup' ? 'Create Account' : 'Sign In'}
            </button>
            <button
              type="button" onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}
              className="w-full text-white/50 hover:text-accent text-sm"
            >
              {mode === 'signup' ? 'Already have an account? Sign in' : 'Need to create the admin account? Sign up'}
            </button>
          </form>
        </div>
      </main>
    </>
  );
};

export default AdminLoginPage;
