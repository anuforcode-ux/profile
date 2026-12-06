import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, checkingSession } = useAuth();

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080B14] text-textPrimary">
        <div className="glass-panel flex items-center gap-3 rounded-2xl px-6 py-4 font-mono text-xs text-[#7DD3FC]">
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#38BDF8] border-t-transparent" />
          Verifying admin session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
