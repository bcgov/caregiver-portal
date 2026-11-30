import React from 'react';
import BCLogo from '../../assets/BCID_H_RGB_pos.png';
import AgencyUserMenu from './AgencyUserMenu';
import { useAgencyAuth } from '../../hooks/useAgencyAuth';

const AgencyHeader = () => {
  const { agencyUser } = useAgencyAuth();

  return (
    <header className="top-nav">
      <title>B.C. Agency Portal</title>
      <div className="nav-bar">
        <div className="nav-left">
          <img src={BCLogo} alt="BC Government Logo" className="bc-logo" />
        </div>
        <div className="nav-right">
          {agencyUser && <AgencyUserMenu />}
        </div>
      </div>
    </header>
  );
};

export default AgencyHeader;
