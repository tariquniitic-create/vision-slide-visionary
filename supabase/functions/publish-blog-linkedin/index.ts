import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return json({ error: 'Unauthorized' }, 401);
    }

    const userClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace('Bearer ', '');
    const { data: claims, error: claimsErr } = await userClient.auth.getClaims(token);
    if (claimsErr || !claims?.claims) return json({ error: 'Unauthorized' }, 401);
    const userId = claims.claims.sub;

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: roleRow } = await admin
      .from('user_roles')
      .select('id')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .maybeSingle();

    if (!roleRow) return json({ error: 'Forbidden — admin only' }, 403);

    const body = await req.json().catch(() => ({}));
    const { postId, testUrl } = body ?? {};

    // Get webhook URL (allow override for "Test Fire" from settings page)
    let webhookUrl: string | null = testUrl ?? null;
    if (!webhookUrl) {
      const { data: settings } = await admin
        .from('site_settings')
        .select('zapier_webhook_url')
        .eq('singleton', true)
        .maybeSingle();
      webhookUrl = settings?.zapier_webhook_url ?? null;
    }

    if (!webhookUrl) {
      return json({ error: 'No Zapier webhook URL configured. Add one in /admin/settings.' }, 400);
    }

    let payload: Record<string, unknown>;

    if (testUrl && !postId) {
      payload = {
        test: true,
        title: 'Test post from Uniitic Technolabs',
        excerpt: 'If you can see this in your Zap history, the webhook is working.',
        url: 'https://uniitictechnolabs.com/blog',
        category: 'Test',
        date: new Date().toISOString().slice(0, 10),
        author: 'Uniitic Team',
      };
    } else {
      if (!postId) return json({ error: 'postId required' }, 400);
      const { data: post, error: postErr } = await admin
        .from('blog_posts')
        .select('*')
        .eq('id', postId)
        .maybeSingle();
      if (postErr || !post) return json({ error: 'Post not found' }, 404);
      if (!post.is_published) return json({ error: 'Post is not published yet' }, 400);

      payload = {
        title: post.title,
        excerpt: post.excerpt,
        url: `https://uniitictechnolabs.com/blog/${post.slug}`,
        category: post.category,
        date: post.post_date,
        author: post.author,
      };
    }

    const zapRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!zapRes.ok) {
      const text = await zapRes.text();
      console.error('Zapier webhook failed', zapRes.status, text);
      return json({ error: 'Zapier webhook failed', status: zapRes.status, details: text }, zapRes.status);
    }

    if (postId) {
      await admin
        .from('blog_posts')
        .update({ linkedin_posted_at: new Date().toISOString() })
        .eq('id', postId);
    }

    return json({ ok: true });
  } catch (e) {
    console.error('publish-blog-linkedin error', e);
    return json({ error: (e as Error).message }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
