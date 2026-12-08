import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AgencyHeader from './AgencyHeader';
import Footer from '../Footer';
import PortalSwitchBanner from '../PortalSwitchBanner';
import { AgencyAuthProvider } from '../../hooks/useAgencyAuth';


const AGENCY_FOOTER_LINKS = [{ href: '/agency', label: 'Home' }];


const AgencyLayout = () => {
    const { pathname } = useLocation();
    const showPortalSwitch = pathname === '/agency' || pathname === '/agency/';

   return (
  <AgencyAuthProvider>
    {showPortalSwitch && (
        <PortalSwitchBanner
          prompt="Are you a foster or kinship caregiver?"
          linkText="Go to the Foster & Care Provider Portal"
          to="/login"
        />
      )}
    <AgencyHeader />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer title="Agency Portal" links={AGENCY_FOOTER_LINKS} moreInfoLinks={[]} />
  </AgencyAuthProvider>
);}

export default AgencyLayout;
