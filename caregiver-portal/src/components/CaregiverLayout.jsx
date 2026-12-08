import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SessionExpiryModal from './modals/SessionExpiryModal';
import PortalSwitchBanner from './PortalSwitchBanner';

const FOOTER_PATHS = ['/', '/login', '/dashboard', '/privacy', '/contactus'];
const LANDING_PATHS = ['/', '/login'];
const AGENCY_ON = import.meta.env.VITE_AGENCY_ON === 'true';

const CaregiverLayout = () => {
    const location = useLocation();
    const showFooter = FOOTER_PATHS.includes(location.pathname);
    const showPortalSwitch = AGENCY_ON && LANDING_PATHS.includes(location.pathname);

    return (
      <>
        {showPortalSwitch && (
          <PortalSwitchBanner
            prompt="Are you a contracted care provider agency or family care home?"
            linkText="Visit the Agency Portal"
            to="/agency"
          />
        )}
        <Header />
        <SessionExpiryModal />
        <main className="main-content">
          <Outlet />
        </main>
        {showFooter && <Footer />}
      </>
    );
  };

  export default CaregiverLayout;
