import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminGuard from '@/components/admin/AdminGuard';
import { Plus, Edit, Trash2, ExternalLink, CheckCircle, Circle, Linkedin } from 'lucide-react';

const AdminPostsInner = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('blog_posts')
      .select('id, slug, title, category, post_date, is_published, linkedin_posted_at, updated_at')
      .order('post_date', { ascending: false });
    if (error) setErr(error.message);
    setPosts(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm('Delete this post permanently?')) return;
    const { error } = await supabase.from('blog_posts').delete().eq('id', id);
    if (error) alert(error.message);
    else load();
  };

  return (
    <>
      <Helmet><title>Posts | Admin</title><meta name="robots" content="noindex" /></Helmet>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
          <p className="text-white/50 text-sm mt-1">{posts.length} total</p>
        </div>
        <Link to="/admin/posts/new" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90">
          <Plus size={16} /> New Post
        </Link>
      </div>

      {err && <p className="text-red-400 mb-4">{err}</p>}
      {loading ? (
        <p className="text-white/50">Loading…</p>
      ) : (
        <div className="rounded-2xl border border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-white/60 text-left">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">LinkedIn</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-t border-white/5 text-white/80">
                  <td className="px-5 py-3 font-medium">{p.title}</td>
                  <td className="px-5 py-3 text-white/60">{p.category}</td>
                  <td className="px-5 py-3 text-white/60">{p.post_date}</td>
                  <td className="px-5 py-3">
                    {p.is_published ? (
                      <span className="inline-flex items-center gap-1.5 text-green-400"><CheckCircle size={14} />Published</span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-white/50"><Circle size={14} />Draft</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {p.linkedin_posted_at ? (
                      <span className="inline-flex items-center gap-1.5 text-accent"><Linkedin size={14} />Posted</span>
                    ) : (
                      <span className="text-white/40">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      {p.is_published && (
                        <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer" className="p-2 rounded hover:bg-white/5 text-white/60 hover:text-white" title="View">
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <Link to={`/admin/posts/${p.id}`} className="p-2 rounded hover:bg-white/5 text-white/60 hover:text-accent" title="Edit">
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => del(p.id)} className="p-2 rounded hover:bg-white/5 text-white/60 hover:text-red-400" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-white/40">No posts yet. Create your first one.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

const AdminPostsPage = () => (
  <AdminGuard><AdminLayout><AdminPostsInner /></AdminLayout></AdminGuard>
);

export default AdminPostsPage;
