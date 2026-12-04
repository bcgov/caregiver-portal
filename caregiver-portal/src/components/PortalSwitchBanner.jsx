import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';

const PortalSwitchBanner = ({ prompt, linkText, to }) => (
  <nav className="portal-switch-banner" aria-label="Switch portal">
    <div className="portal-switch-banner-content">
      <span><Info className="welcome-link-icon" size={14} />{"  "}{prompt}</span>
      <Link className="portal-switch-banner-link" to={to}>{linkText}</Link>
    </div>
  </nav>
);

export default PortalSwitchBanner;
