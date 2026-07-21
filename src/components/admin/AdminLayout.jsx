import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { FileText, Settings, LogOut, Plus } from 'lucide-react';

const NavItem = ({ to, icon: Icon, children, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
      active ? 'bg-accent text-accent-foreground' : 'text-white/70 hover:bg-white/5 hover:text-white'
    }`}
  >
    <Icon size={16} /> {children}
  </Link>
);

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <aside className="w-64 border-r border-white/10 min-h-screen p-5 flex flex-col">
          <Link to="/admin" className="text-white font-bold text-lg mb-8">
            Uniitic <span className="text-accent">Admin</span>
          </Link>
          <nav className="flex flex-col gap-1">
            <NavItem to="/admin" icon={FileText} active={location.pathname === '/admin'}>
              Posts
            </NavItem>
            <NavItem to="/admin/posts/new" icon={Plus} active={location.pathname === '/admin/posts/new'}>
              New Post
            </NavItem>
            <NavItem to="/admin/settings" icon={Settings} active={location.pathname === '/admin/settings'}>
              Settings
            </NavItem>
          </nav>
          <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
            <Link
              to="/"
              className="block text-white/50 hover:text-accent text-sm px-4 py-2"
            >
              ← Back to site
            </Link>
            <button
              onClick={signOut}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </aside>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
