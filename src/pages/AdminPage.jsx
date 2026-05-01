import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import AdminLogin from '../components/admin/AdminLogin';
import AdminDashboard from '../components/admin/AdminDashboard';
import { Helmet } from 'react-helmet-async';

export default function AdminPage() {
  const { isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Admin Panel - Shivam Electronics</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {isAuthenticated ? <AdminDashboard /> : <AdminLogin onLoginSuccess={() => {}} />}
    </>
  );
}