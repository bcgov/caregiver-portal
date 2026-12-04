import React from 'react';
import { ExternalLink } from 'lucide-react';
import Button from '../Button';
import { useCommon } from '../../hooks/useCommon';

const AgencyWelcomeCard = ({login, user, children}) => {

    const {toTitleCase} = useCommon();

    return (
        <div className="welcome-card-container-nogold">
            <div className="welcome-card-element">
            <h1 className='welcome-card-header'>Caregiver Agency Portal</h1>
            </div>
            { login && (
            <>
            <p className='welcome-card-content'>As a contracted agency in British Columbia, use the portal to screen prospective caregivers and manage the employment status of your caregiver roster.</p>
            <div className="welcome-card-element">

            <Button variant="nav" onClick={login}>Business BCeID Log In</Button>
            <p className='welcome-card-content'>You need to be registered with the <a className="welcome-link" href="https://id.gov.bc.ca/account/setup-instruction" target="_blank">Service Provider Portal<ExternalLink className="welcome-link-icon" /></a> to log in.</p>
            </div>
            </>
            )}
            { !login && user && (
            <p className='welcome-card-content'>Welcome, {toTitleCase(user.name)}!</p>
            )}
            { children && (
            <div className='welcome-card-content'>{children}</div>
            )}

        </div>

    )
}

export default AgencyWelcomeCard;
