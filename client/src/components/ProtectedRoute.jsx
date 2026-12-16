import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
export default function ProtectedRoute({ children, admin = false }) {
  const { user } = useAuth();
  if (!localStorage.getItem('token') || !user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/my-reports" replace />;
  if (!admin && user.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}
