import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const AdminGuard = ({ children }) => {
  const { loading, user, isAdmin } = useAuth();
  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-white/60">Loading…</div>;
  }
  if (!user) return <Navigate to="/admin/login" replace />;
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-white mb-3">Not authorized</h1>
          <p className="text-white/60 mb-6">
            This account does not have admin access. Sign in with the admin email
            (info@uniitictechnolabs.com).
          </p>
          <Navigate to="/admin/login" replace />
        </div>
      </div>
    );
  }
  return children;
};

export default AdminGuard;
