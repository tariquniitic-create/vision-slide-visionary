import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export function useAuth() {
  const [session, setSession] = useState(undefined); // undefined = loading
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, s) => {
      setSession(s);
    });
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (!session?.user) {
        setIsAdmin(false);
        setCheckingRole(false);
        return;
      }
      setCheckingRole(true);
      const { data } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin')
        .maybeSingle();
      if (!cancelled) {
        setIsAdmin(!!data);
        setCheckingRole(false);
      }
    }
    if (session !== undefined) check();
    return () => { cancelled = true; };
  }, [session]);

  return { session, user: session?.user ?? null, isAdmin, loading: session === undefined || checkingRole };
}
