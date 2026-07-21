import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { supabase } from '@/integrations/supabase/client';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminGuard from '@/components/admin/AdminGuard';
import { Save, Send } from 'lucide-react';

const AdminSettingsInner = () => {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('site_settings').select('zapier_webhook_url').eq('singleton', true).maybeSingle();
      if (data?.zapier_webhook_url) setWebhookUrl(data.zapier_webhook_url);
      setLoading(false);
    })();
  }, []);

  const save = async () => {
    setSaving(true); setErr(''); setMsg('');
    const { error } = await supabase
      .from('site_settings')
      .update({ zapier_webhook_url: webhookUrl.trim() || null })
      .eq('singleton', true);
    if (error) setErr(error.message); else setMsg('Saved.');
    setSaving(false);
  };

  const testFire = async () => {
    setErr(''); setMsg('');
    const url = webhookUrl.trim();
    if (!url) { setErr('Enter a webhook URL first.'); return; }
    const { data, error } = await supabase.functions.invoke('publish-blog-linkedin', {
      body: { testUrl: url },
    });
    if (error) setErr(error.message);
    else if (data?.ok) setMsg('Test webhook fired. Check your Zap history in Zapier.');
    else setErr(JSON.stringify(data));
  };

  if (loading) return <p className="text-white/50">Loading…</p>;

  return (
    <>
      <Helmet><title>Settings | Admin</title><meta name="robots" content="noindex" /></Helmet>
      <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
      <p className="text-white/50 text-sm mb-8">Configure how published posts get sent to LinkedIn via Zapier.</p>

      <div className="max-w-2xl rounded-2xl border border-white/10 p-6 space-y-5">
        <div>
          <label className="block text-white/70 text-sm mb-1.5">Zapier Catch Hook URL</label>
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 text-white focus:border-accent focus:outline-none"
            placeholder="https://hooks.zapier.com/hooks/catch/…"
            value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)}
          />
          <p className="text-white/40 text-xs mt-2 leading-relaxed">
            In Zapier: create a Zap → Trigger: <b>Webhooks by Zapier → Catch Hook</b> → copy the URL and paste here.
            Action: <b>LinkedIn → Create Company Page Update</b>. Map Comment to <code className="text-accent">{'{{title}}'}</code> + <code className="text-accent">{'{{excerpt}}'}</code> + <code className="text-accent">{'{{url}}'}</code>.
          </p>
        </div>

        {msg && <p className="text-green-400 text-sm">{msg}</p>}
        {err && <p className="text-red-400 text-sm">{err}</p>}

        <div className="flex flex-wrap gap-3">
          <button onClick={save} disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 disabled:opacity-50">
            <Save size={16} /> Save
          </button>
          <button onClick={testFire}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-white/80 hover:border-accent hover:text-accent">
            <Send size={16} /> Send test webhook
          </button>
        </div>
      </div>
    </>
  );
};

const AdminSettingsPage = () => (
  <AdminGuard><AdminLayout><AdminSettingsInner /></AdminLayout></AdminGuard>
);

export default AdminSettingsPage;
