import { Navigate } from 'react-router-dom';
import { useAgencyAuth } from '../../hooks/useAgencyAuth';

const AgencyProtectedRoute = ({ children }) => {
  const { agencyUser, loading } = useAgencyAuth();
  if (loading) return null;
  return agencyUser ? children : <Navigate to="/agency" replace />;
};

export default AgencyProtectedRoute;
