import React, { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import Button from '../../components/Button';
import { useAuth } from '../../hooks/useAuth';
import { useAgencyAuth } from '../../hooks/useAgencyAuth';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const GENERIC_LOGIN_ERROR = "We couldn't log you in. Please try again.";
const LOGIN_ERRORS = {
  login_cancelled: 'Login was cancelled.',
  invalid_identity: 'This portal requires a Business BCeID. Please log in with your Business BCeID.',
};

export default function AgencyLanding() {
    const { user, loading } = useAuth(); // caregiver session
    const { agencyUser, loading: agencyLoading } = useAgencyAuth();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const errorCode = searchParams.get('error');
  const errorMessage = errorCode
    ? (Object.hasOwn(LOGIN_ERRORS, errorCode) ? LOGIN_ERRORS[errorCode] : GENERIC_LOGIN_ERROR)
    : null;

  // Send a signed-in user to their own dashboard
  useEffect(() => {
    if (loading || agencyLoading) return;
    if (agencyUser) {
      navigate('/agency/dashboard', { replace: true });
    } else if (user) {
      // A signed-in caregiver is sent back to their own dashboard
      navigate('/dashboard', { replace: true });
    }
  }, [user, loading, agencyUser, agencyLoading, navigate]);

  if (loading || agencyLoading || user || agencyUser) return null;

  const login = () => {
    // The middleware starts the Business BCeID flow (direct or Kong mode)
    window.location.href = `${API_BASE}/auth/agency/login`;
  };

  return (
    <div className="page-details">
      <div className="page-details-row">
        <h1>Agency Portal</h1>
      </div>
      <div className="page-details-row">
        <p>For contracted agencies and family care homes approved to use the ministry's service provider portal.</p>
      </div>
      {errorMessage && (
        <div className="page-details-row">
          <p role="alert">{errorMessage}</p>
        </div>
      )}

      <div className="page-details-row">

        <Button variant="primary" onClick={login}>Log in with Business BCeID</Button>
      </div>
      <div className="page-details-row">
        <p>
          You need a{' '}
          <a className="welcome-link" href="https://www.bceid.ca/" target="_blank" rel="noreferrer">
            Business BCeID <ExternalLink className="welcome-link-icon" />
          </a>{' '}
          to log in.
        </p>
      </div>
      <div className="page-details-row">
        <p>
          Are you a foster or kinship caregiver?{' '}
          <Link to="/login">Go to the Foster &amp; Care Provider Portal</Link>
        </p>
      </div>
    </div>
  );
}
