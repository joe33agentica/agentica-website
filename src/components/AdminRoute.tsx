import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminRouteProps {
  children: React.ReactNode;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAdminAccess = async () => {
      try {
        // Check if user is logged in
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          setIsAuthorized(false);
          setIsLoading(false);
          return;
        }

        if (!session?.user) {
          setIsAuthorized(false);
          setIsLoading(false);
          return;
        }

        // Query profiles to check admin status
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('is_admin')
          .eq('email', session.user.email)
          .single();

        if (profileError) {
          console.error('Profile query error:', profileError);
          setIsAuthorized(false);
          setIsLoading(false);
          return;
        }

        // Check if user is admin
        if (profile?.is_admin === true) {
          setIsAuthorized(true);
        } else {
          setIsAuthorized(false);
        }

      } catch (error) {
        console.error('Admin access check error:', error);
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminAccess();
  }, []);

  // Show loading spinner while checking authorization
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-white">Checking authorization...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authorized
  if (!isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  // Render protected content if authorized
  return <>{children}</>;
};

export default AdminRoute;