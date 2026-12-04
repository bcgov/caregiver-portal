import React, { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import Button from '../../components/Button';
import AgencyWelcomeCard from '../../components/cards/AgencyWelcomeCard';
import { useAgencyAuth } from '../../hooks/useAgencyAuth';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const GENERIC_LOGIN_ERROR = "We couldn't log you in. Please try again.";
const LOGIN_ERRORS = {
  login_cancelled: 'Login was cancelled.',
  invalid_identity: 'This portal requires a Business BCeID. Please log in with your Business BCeID.',
};

export default function AgencyLanding() {
  const { agencyUser, loading } = useAgencyAuth();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const errorCode = searchParams.get('error');
  const errorMessage = errorCode
    ? (Object.hasOwn(LOGIN_ERRORS, errorCode) ? LOGIN_ERRORS[errorCode] : GENERIC_LOGIN_ERROR)
    : null;

  // Only the agency session matters here; a BCSC session can exist alongside it
  useEffect(() => {
    if (!loading && agencyUser) {
      navigate('/agency/dashboard', { replace: true });
    }
  }, [agencyUser, loading, navigate]);

  if (loading || agencyUser) return null;

  const login = () => {
    // The middleware starts the Business BCeID flow (direct or Kong mode)
    window.location.href = `${API_BASE}/auth/agency/login`;
  };

  return (
    <div className="page">


      <div className="task-frame-noimage">
        <div className="task-content">
        <AgencyWelcomeCard login={login}></AgencyWelcomeCard>
        </div>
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
