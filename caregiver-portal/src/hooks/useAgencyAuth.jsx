import { createContext, useContext, useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const AgencyAuthContext = createContext(null);

export const useAgencyAuth = () => {
  const context = useContext(AgencyAuthContext);
  if (!context) {
    throw new Error('useAgencyAuth must be used within AgencyAuthProvider');
  }
  return context;
};
// Agency (Business BCeID) session, separate from the caregiver useAuth
export const AgencyAuthProvider = ({ children }) => {
    const [agencyUser, setAgencyUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      let cancelled = false;
      let expiryTimer;

      const checkStatus = async () => {
        try {
          const response = await fetch(`${API_BASE}/auth/agency/status`, {
            credentials: 'include',
          });
          const data = response.ok ? await response.json() : null;
          if (cancelled) return;
          setAgencyUser(data?.user ?? null);
          if (data?.expiresAt) {
            // Drop the user when the session ends; the protected route then sends them to /agency
            expiryTimer = setTimeout(
              () => setAgencyUser(null),
              Math.max(0, data.expiresAt - Date.now()),
            );
          }
        } catch {
          if (!cancelled) setAgencyUser(null);
        } finally {
          if (!cancelled) setLoading(false);
        }
      };

      checkStatus();
      return () => {
        cancelled = true;
        clearTimeout(expiryTimer);
      };
    }, []);

    const logout = () => {
      window.location.href = `${API_BASE}/auth/agency/logout`;
    };

    return (
      <AgencyAuthContext.Provider value={{ agencyUser, loading, logout }}>
        {children}
      </AgencyAuthContext.Provider>
    );
  };
