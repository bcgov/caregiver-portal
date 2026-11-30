import React, { useEffect, useRef, useState } from 'react';
import { Building2, X } from 'lucide-react';
import Button from '../Button';
import { useAgencyAuth } from '../../hooks/useAgencyAuth';

const AgencyUserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { agencyUser, logout } = useAgencyAuth();
  const menuRef = useRef(null);
  const name = agencyUser?.name || 'User';

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="hamburger-container" ref={menuRef}>
      <Button
        variant="nav"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <>Close menu <X /></>
        ) : (
          <>
            <Building2 />
            <span className="hide-on-tiny-screens">{name}</span>
          </>
        )}
      </Button>

      {isOpen && (
        <div className="dropdown-menu">
          <ul className="menu-list">
            <li className="menu-header">{name}</li>
            <li className="menu-item">
              <button onClick={logout}>Log out</button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AgencyUserMenu;
