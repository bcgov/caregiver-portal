import React from 'react';
import { Outlet } from 'react-router-dom';
import AgencyHeader from './AgencyHeader';
import Footer from '../Footer';
import { AgencyAuthProvider } from '../../hooks/useAgencyAuth';

const AGENCY_FOOTER_LINKS = [{ href: '/agency', label: 'Home' }];

const AgencyLayout = () => (
  <AgencyAuthProvider>
    <AgencyHeader />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer title="Agency Portal" links={AGENCY_FOOTER_LINKS} moreInfoLinks={[]} />
  </AgencyAuthProvider>
);

export default AgencyLayout;
