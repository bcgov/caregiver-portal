import { useAgencyAuth } from '../../hooks/useAgencyAuth';

export default function AgencyDashboard() {
  const { agencyUser } = useAgencyAuth();
  const businessName = agencyUser?.businessName?.trim();

  return (
    <div className="page-details">
      <div className="page-details-row">
        <h1>{businessName ? `${businessName} Agency Dashboard` : 'Agency Dashboard'}</h1>
      </div>
    </div>
  );
}
