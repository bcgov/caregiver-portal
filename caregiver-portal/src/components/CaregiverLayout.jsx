import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SessionExpiryModal from './modals/SessionExpiryModal';

const FOOTER_PATHS = ['/', '/login', '/dashboard', '/privacy', '/contactus'];

const CaregiverLayout = () => {
    const location = useLocation();
    const showFooter = FOOTER_PATHS.includes(location.pathname);

    return (
      <>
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
