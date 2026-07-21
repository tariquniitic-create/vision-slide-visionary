import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminGuard from '@/components/admin/AdminGuard';
import { Plus, Trash2, ArrowLeft, Linkedin, Save, Send } from 'lucide-react';

const CATEGORIES = ['Web Development','Digital Marketing','Software','Branding','Ecommerce','Exhibition','Graphics Design','App Development','Industry','Other'];

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const emptyPost = {
  slug: '', title: '', category: 'Web Development', excerpt: '',
  content: [{ type: 'p', text: '' }],
  author: 'Uniitic Team', read_time: '4 min read',
  post_date: new Date().toISOString().slice(0,10),
  featured: false, wide: false, last_row: false,
  is_published: false, linkedin_posted_at: null,
};

const Field = ({ label, children }) => (
  <div>
    <label className="block text-white/70 text-sm mb-1.5">{label}</label>
    {children}
  </div>
);

const inputCls = 'w-full px-4 py-2.5 rounded-lg bg-black/30 border border-white/10 text-white focus:border-accent focus:outline-none';

const AdminPostEditorInner = () => {
  const { id } = useParams();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();

  const [post, setPost] = useState(emptyPost);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const [slugTouched, setSlugTouched] = useState(!isNew);

  useEffect(() => {
    if (isNew) return;
    (async () => {
      const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).maybeSingle();
      if (error) setErr(error.message);
      else if (data) setPost({ ...data, content: Array.isArray(data.content) ? data.content : [] });
      setLoading(false);
    })();
  }, [id, isNew]);

  const update = (patch) => setPost((p) => ({ ...p, ...patch }));
  const updateTitle = (title) => {
    update({ title });
    if (!slugTouched) update({ slug: slugify(title) });
  };

  const setBlock = (i, patch) => {
    const next = post.content.slice();
    next[i] = { ...next[i], ...patch };
    update({ content: next });
  };
  const addBlock = (type) => {
    const b = type === 'list' ? { type, items: [''] } : { type, text: '' };
    update({ content: [...post.content, b] });
  };
  const removeBlock = (i) => update({ content: post.content.filter((_, idx) => idx !== i) });

  const save = async (publish = null) => {
    setErr('');
    setSaving(true);
    const payload = {
      ...post,
      slug: post.slug || slugify(post.title),
      is_published: publish === null ? post.is_published : publish,
    };
    try {
      let result;
      if (isNew) {
        result = await supabase.from('blog_posts').insert(payload).select('id').single();
      } else {
        result = await supabase.from('blog_posts').update(payload).eq('id', id).select('id').single();
      }
      if (result.error) throw result.error;

      // Fire LinkedIn webhook on transition to published
      const nowPublished = payload.is_published;
      const wasPublished = !isNew && post.linkedin_posted_at; // already posted before
      if (nowPublished && !wasPublished && (publish === true || (isNew && payload.is_published))) {
        const { error: fnErr } = await supabase.functions.invoke('publish-blog-linkedin', {
          body: { postId: result.data.id },
        });
        if (fnErr) {
          alert('Post saved, but LinkedIn webhook failed: ' + fnErr.message);
        }
      }
      navigate('/admin');
    } catch (e) {
      setErr(e.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-white/50">Loading…</p>;

  return (
    <>
      <Helmet><title>{isNew ? 'New Post' : 'Edit Post'} | Admin</title><meta name="robots" content="noindex" /></Helmet>

      <Link to="/admin" className="inline-flex items-center gap-2 text-white/60 hover:text-accent mb-6 text-sm"><ArrowLeft size={14} /> Back to posts</Link>

      <div className="flex items-start justify-between mb-8 gap-6 flex-wrap">
        <h1 className="text-2xl font-bold text-white">{isNew ? 'New Post' : 'Edit Post'}</h1>
        <div className="flex gap-3">
          <button onClick={() => save(false)} disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-white/80 hover:border-accent hover:text-accent disabled:opacity-50">
            <Save size={16} /> Save Draft
          </button>
          <button onClick={() => save(true)} disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 disabled:opacity-50">
            <Send size={16} /> {post.linkedin_posted_at ? 'Update (published)' : 'Publish + Post to LinkedIn'}
          </button>
        </div>
      </div>

      {err && <p className="text-red-400 mb-4">{err}</p>}
      {post.linkedin_posted_at && (
        <p className="text-accent text-sm mb-4 flex items-center gap-2"><Linkedin size={14} />Already posted to LinkedIn on {new Date(post.linkedin_posted_at).toLocaleString()}. Re-publishing will NOT re-post.</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <Field label="Title">
            <input className={inputCls} value={post.title} onChange={(e) => updateTitle(e.target.value)} />
          </Field>
          <Field label="Slug (URL: /blog/…)">
            <input className={inputCls} value={post.slug} onChange={(e) => { setSlugTouched(true); update({ slug: slugify(e.target.value) }); }} />
          </Field>
          <Field label="Excerpt (shows on cards + used in LinkedIn post)">
            <textarea className={inputCls} rows={3} value={post.excerpt} onChange={(e) => update({ excerpt: e.target.value })} />
          </Field>

          <div className="rounded-2xl border border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Content Blocks</h2>
              <div className="flex gap-2">
                <button type="button" onClick={() => addBlock('p')} className="text-xs px-3 py-1.5 rounded border border-white/15 text-white/70 hover:text-accent hover:border-accent"><Plus size={12} className="inline" /> Paragraph</button>
                <button type="button" onClick={() => addBlock('h2')} className="text-xs px-3 py-1.5 rounded border border-white/15 text-white/70 hover:text-accent hover:border-accent"><Plus size={12} className="inline" /> Heading</button>
                <button type="button" onClick={() => addBlock('list')} className="text-xs px-3 py-1.5 rounded border border-white/15 text-white/70 hover:text-accent hover:border-accent"><Plus size={12} className="inline" /> List</button>
              </div>
            </div>
            <div className="space-y-4">
              {post.content.map((b, i) => (
                <div key={i} className="rounded-lg bg-black/20 border border-white/5 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/40 text-xs uppercase tracking-wide">{b.type === 'p' ? 'Paragraph' : b.type === 'h2' ? 'Heading' : 'Bullet list'}</span>
                    <button type="button" onClick={() => removeBlock(i)} className="text-white/40 hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                  {b.type === 'list' ? (
                    <div className="space-y-2">
                      {(b.items || []).map((it, j) => (
                        <div key={j} className="flex gap-2">
                          <input className={inputCls} value={it} onChange={(e) => {
                            const items = b.items.slice(); items[j] = e.target.value; setBlock(i, { items });
                          }} />
                          <button type="button" onClick={() => setBlock(i, { items: b.items.filter((_, k) => k !== j) })} className="px-2 text-white/40 hover:text-red-400"><Trash2 size={14} /></button>
                        </div>
                      ))}
                      <button type="button" onClick={() => setBlock(i, { items: [...(b.items || []), ''] })} className="text-xs text-accent hover:underline">+ Add item</button>
                    </div>
                  ) : (
                    <textarea className={inputCls} rows={b.type === 'h2' ? 1 : 3} value={b.text || ''} onChange={(e) => setBlock(i, { text: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <Field label="Category">
            <select className={inputCls} value={post.category} onChange={(e) => update({ category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Author">
            <input className={inputCls} value={post.author} onChange={(e) => update({ author: e.target.value })} />
          </Field>
          <Field label="Read time">
            <input className={inputCls} value={post.read_time || ''} onChange={(e) => update({ read_time: e.target.value })} />
          </Field>
          <Field label="Publish date">
            <input type="date" className={inputCls} value={post.post_date} onChange={(e) => update({ post_date: e.target.value })} />
          </Field>
          <div className="rounded-2xl border border-white/10 p-4 space-y-3">
            <p className="text-white/60 text-xs uppercase tracking-wide">Layout hints (blog grid)</p>
            {[
              ['featured', 'Featured (large card, top row)'],
              ['wide', 'Wide card (bottom row, 2 columns)'],
              ['last_row', 'Small last-row card'],
            ].map(([k, label]) => (
              <label key={k} className="flex items-center gap-2 text-white/80 text-sm">
                <input type="checkbox" checked={post[k]} onChange={(e) => update({ [k]: e.target.checked })} /> {label}
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const AdminPostEditorPage = () => (
  <AdminGuard><AdminLayout><AdminPostEditorInner /></AdminLayout></AdminGuard>
);

export default AdminPostEditorPage;
