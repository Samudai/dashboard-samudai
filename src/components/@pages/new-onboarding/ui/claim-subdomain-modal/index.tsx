import React, { useState } from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './claim-subdomain-modal.module.scss';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Input from 'ui/@form/Input/Input';

interface ClaimSubdomainModalProps {}

export const ClaimSubdomainModal: React.FC<ClaimSubdomainModalProps> = (props) => {
    const [subdomain, setSubdomain] = useState('');

    return (
        <Popup className={css.root}>
            <h2 className={css.title}>
                <span>🎉</span>
                <span>Claim Subdomain</span>
            </h2>

            <p className={css.text}>
                Your DAO now has an identity, send it to anyone over the internet.
            </p>

            <PopupSubtitle 
                className={css.subtitle}
                text="Claim Subdomain" 
            />
      
            <Input 
                className={css.input}
                value={subdomain}
                onChange={ev => setSubdomain(ev.target.value)}
                placeholder="yourdaoname.samudai.eth"
            />
        
            <button className={css.button}>
                Claim Subdomain
            </button>
        </Popup>
    );
};
