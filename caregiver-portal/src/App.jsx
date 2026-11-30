// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import EnvironmentBanner from './components/EnvironmentBanner';
import CaregiverLayout from './components/CaregiverLayout';
import AgencyLayout from './components/agency/AgencyLayout';
import AgencyLanding from './pages/agency/AgencyLanding';
import AgencyDashboard from './pages/agency/AgencyDashboard';
import AgencyProtectedRoute  from './components/agency/AgencyProtectedRoute';
import "@bcgov/bc-sans/css/BC_Sans.css"

// Components
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthCallback } from './components/AuthCallback';
//import SessionExpiryModal from './components/modals/SessionExpiryModal';
//import Footer from './components/Footer';
//import Header from './components/Header';

import "./styles/index.css";
// Pages

import LoginPage from './pages/Login';
import Dashboard from "./pages/Dashboard";
import ContactUs from "./pages/ContactUs";
import Privacy from './pages/Privacy';
import HouseholdLanding from './pages/HouseholdLanding';
import FosterApplicationProcess from './pages/FosterApplicationProcess';
import KinshipApplicationProcess from './pages/KinshipApplicationProcess';
import FosterApplicationPackage from './pages/FosterApplicationPackage';
import KinshipApplicationPackage from './pages/KinshipApplicationPackage';
import ApplicationForm from './pages/ApplicationForm';
import ProfileForm from './pages/ProfileForm';
import HouseholdForm from './pages/HouseholdForm';
import ReferralForm from './pages/ReferralForm';
import ConsentSummary from './pages/ConsentSummary';
import ConsentOverview from './pages/ConsentOverview';
import ManageHousehold from './pages/ManageHousehold';
import ManageReliefProviders from './pages/ManageReliefProviders';
import AddHouseholdMember from './pages/AddHouseholdMember';
import AddReliefProvider from './pages/AddReliefProvider';
import ReliefProviderOverview from './pages/ReliefProviderOverview';
import MedicalForms from './pages/MedicalForms';
import ProspectiveCaregiverTraining from './pages/ProspectiveCaregiverTraining';
import ReferralPackage from './pages/ReferralPackage';
import ReferralApplicationForm from './pages/ReferralApplicationForm';
import ScreeningForm from './pages/ScreeningForm';
import ScreeningPackage from './pages/ScreeningPackage';
import FormResubmission from './pages/FormResubmission';
import FormResubmissionList from './pages/FormResubmissionList';
import ActiveCaregiverTraining from './pages/ActiveCaregiverTraining';

// Component to conditionally render Footer
/*
const ConditionalFooter = () => {
  const location = useLocation();
  const showFooter = location.pathname === '/' ||
                      location.pathname === '/login' ||
                      location.pathname === '/dashboard' ||
                      location.pathname === '/privacy' ||
                      location.pathname === '/contactus';

  return showFooter ? <Footer /> : null;
};
*/

const RELIEF_ON = import.meta.env.VITE_RELIEF_PROVIDERS_ON === 'true' || false;
const AGENCY_ON = import.meta.env.VITE_AGENCY_ON === 'true' || false;

const App = () => {

  return (
    <Router>
    <div className="page-wrapper">
    <EnvironmentBanner />


      <Routes>

        {/* Agency (Business BCeID) */}
        {AGENCY_ON ? (
          <Route path="/agency" element={<AgencyLayout />}>
            <Route index element={<AgencyLanding />} />
            <Route path="dashboard" element={<AgencyProtectedRoute><AgencyDashboard /></AgencyProtectedRoute>} />
            <Route path="*" element={<Navigate to="/agency" replace />} />
          </Route>
        ) : (
          <Route path="/agency/*" element={<Navigate to="/login" replace />} />
        )}

        {/* Caregiver (BC Services Card) */}
        <Route element={<CaregiverLayout />}>

        {/* Public routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/household" element={<HouseholdLanding />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
        {/* Process */}
        <Route path="/foster-application/:applicationPackageId" element={<ProtectedRoute><FosterApplicationProcess /></ProtectedRoute>}/>
        <Route path="/kinship-application/:applicationPackageId" element={<ProtectedRoute><KinshipApplicationProcess /></ProtectedRoute>}/>
        {/* Form Resubmission */}
        <Route path="/foster-application/:applicationPackageId/resubmit" element={<ProtectedRoute><FormResubmissionList/></ProtectedRoute>}/>
        <Route path="/kinship-application/:applicationPackageId/resubmit" element={<ProtectedRoute><FormResubmissionList/></ProtectedRoute>}/>
        <Route path="/foster-application/:applicationPackageId/resubmit/:applicationFormId" element={<ProtectedRoute><FormResubmission /></ProtectedRoute>}/>
        <Route path="/kinship-application/:applicationPackageId/resubmit/:applicationFormId" element={<ProtectedRoute><FormResubmission /></ProtectedRoute>}/>
        {/* Referral Package */}
        <Route path="/foster-application/referral-package/:applicationPackageId" element={<ProtectedRoute><ReferralPackage /></ProtectedRoute>}/>
        <Route path="/foster-application/referral-package/:applicationPackageId/application-form/:applicationFormId" element={<ProtectedRoute><ReferralApplicationForm /></ProtectedRoute>}/>
        {/* Application Package*/}
        <Route path="/foster-application/application-package/:applicationPackageId" element={<ProtectedRoute><FosterApplicationPackage /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId" element={<ProtectedRoute><KinshipApplicationPackage /></ProtectedRoute>}/>
        {/* Forms */}
        <Route path="/foster-application/application-package/:applicationPackageId/application-form/:applicationFormId" element={<ProtectedRoute><ApplicationForm /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId/application-form/:applicationFormId" element={<ProtectedRoute><ApplicationForm /></ProtectedRoute>}/>

        <Route path="/foster-application/application-package/:applicationPackageId/referral-form/:applicationFormId" element={<ProtectedRoute><ReferralForm /></ProtectedRoute>}/>
        {/* Household Form */}
        <Route path="/foster-application/application-package/:applicationPackageId/household-form/:applicationFormId" element={<ProtectedRoute><HouseholdForm /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId/household-form/:applicationFormId" element={<ProtectedRoute><HouseholdForm /></ProtectedRoute>}/>
        {/* Consent Summary */}
        <Route path="/foster-application/application-package/:applicationPackageId/consent-summary/" element={<ProtectedRoute><ConsentSummary /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId/consent-summary/" element={<ProtectedRoute><ConsentSummary /></ProtectedRoute>}/>
        <Route path="/foster-application/application-package/:applicationPackageId/consent-summary/:householdMemberId" element={<ProtectedRoute><ConsentOverview /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId/consent-summary/:householdMemberId" element={<ProtectedRoute><ConsentOverview /></ProtectedRoute>}/>
        <Route path="/additional-adult/application-package/:applicationPackageId/consent-summary/" element={<ProtectedRoute><ConsentSummary /></ProtectedRoute>}/>
        <Route path="/additional-adult/application-package/:applicationPackageId/consent-summary/:householdMemberId" element={<ProtectedRoute><ConsentOverview /></ProtectedRoute>}/>

        {/* Medical Forms */}
        <Route path="/foster-application/application-package/:applicationPackageId/medical-forms/:householdMemberId" element={<ProtectedRoute><MedicalForms /></ProtectedRoute>}/>
        <Route path="/kinship-application/application-package/:applicationPackageId/medical-forms/:householdMemberId" element={<ProtectedRoute><MedicalForms /></ProtectedRoute>}/>
        {/* TRAINING */}
        <Route path="/foster-application/application-package/:applicationPackageId/training/" element={<ProtectedRoute><ProspectiveCaregiverTraining /></ProtectedRoute>}/>
        <Route path="/caregiver-training" element={<ProtectedRoute><ActiveCaregiverTraining /></ProtectedRoute>}/>
        {/* Manage Household */}
        <Route path="/manage-household" element={<ProtectedRoute><ManageHousehold /></ProtectedRoute>}/>
        <Route path="/manage-household/add" element={<ProtectedRoute><AddHouseholdMember /></ProtectedRoute>}/>
        {RELIEF_ON && (
          <>
            <Route path="/manage-relief-providers" element={<ProtectedRoute><ManageReliefProviders /></ProtectedRoute>}/>
            <Route path="/manage-relief-providers/add" element={<ProtectedRoute><AddReliefProvider /></ProtectedRoute>}/>
            <Route path="/manage-relief-providers/:applicationPackageId/:householdMemberId" element={<ProtectedRoute><ReliefProviderOverview /></ProtectedRoute>}/>
          </>
        )}

        <Route path="/foster-application/application-package/profile-form/:applicationFormId" element={<ProtectedRoute><ProfileForm /></ProtectedRoute>}/>
        {/* Screening Package */}
        <Route path="/screening-package/:householdMemberId" element={<ProtectedRoute><ScreeningPackage /></ProtectedRoute>}/>
        <Route path="/screening-package/:householdMemberId/screening-form/:applicationFormId" element={<ProtectedRoute><ScreeningForm /></ProtectedRoute>}/>
        </Route>
      </Routes>

    </div>
    </Router>

    );
  };

export default App;
