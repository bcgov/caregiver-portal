// src/pages/login.jsx
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/index.css";
import Button from "../components/Button";
import FosterApplicationStart from "../components/FosterApplicationStart";
import WelcomeCard from "../components/cards/WelcomeCard";
import OOCApplicationStart from "../components/OOCApplicationStart";
import AccessCard from "../components/cards/AccessCard";
import { Loader2 } from "lucide-react";


export default function Home() {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const AGENCY_ON = import.meta.env.VITE_AGENCY_ON === 'true' || false;

  // redirect to dashboard if user is logged in
  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

    // Only show the login UI if there's no authenticated user
    if (user) {
      // Show a brief loading state while redirecting
      return (
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Redirecting to dashboard...</p>
          </div>
        </div>
      );
    }

  return (
    <div className="page">
        <div className="task-frame-image">

          <div className="task-content">
          <WelcomeCard login={login}></WelcomeCard>
          </div>
        </div>
        <div className="page-details">
          <div className="page-details-row">
            <p>Thank you for your interest in supporting children and youth who need a safe, stable, and nurturing home. Every child deserves care rooted in respect, belonging, and compassion. Your willingness to help makes a meaningful difference.</p>
          </div>
          <div className="page-details-row">
            <div className="page-details-content">
                <FosterApplicationStart onClick={login} disabled={true} showImage={false}/>
                <OOCApplicationStart></OOCApplicationStart>
                <AccessCard login={login} active={false}/>
            </div>
            </div>
            {AGENCY_ON && (
          <div className="page-details-row">
            <p>
              Are you a contracted agency or family care home?{' '}
              <Link to="/agency">Log in to the Agency Portal</Link>
            </p>
          </div>
        )}
        </div>
    </div>
  );
}
