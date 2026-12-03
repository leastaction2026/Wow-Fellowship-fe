import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoadingState } from '../components/ui/LoadingState';

export function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, isInitializing, admin } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light">
        <LoadingState label="Verifying administrator session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(admin?.role)) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
