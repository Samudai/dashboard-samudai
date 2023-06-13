import React, { useState } from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './claim-subdomain-modal.module.scss';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Input from 'ui/@form/Input/Input';
import { Subdomain } from '@samudai_xyz/web3-sdk';
import { useUpdateSubDomainMutation } from 'store/services/userProfile/userProfile';
import { getMemberId } from 'utils/utils';
import { useTypedSelector } from 'hooks/useStore';
import { toast } from 'utils/toast';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { selectProvider } from 'store/features/common/slice';
import clsx from 'clsx';

interface ClaimSubdomainModalProps {
    type?: 'dao' | 'contributor';
    onClose?: () => void;
}

export const ClaimSubdomainModal: React.FC<ClaimSubdomainModalProps> = ({ type, onClose }) => {
    const [subdomain, setSubdomain] = useState('');
    const provider = useTypedSelector(selectProvider);
    const [updateSubDomain] = useUpdateSubDomainMutation();

    const handleMemberClaim = async () => {
        if (!subdomain) {
            toast('Attention', 5000, 'Enter subdomain name', '')()
        }
        try {
            const sdk = new Subdomain(process.env.REACT_APP_ENV!);
            const res = await sdk.claimSubdomain(
                subdomain,
                provider!,
                getMemberId(),
                localStorage.getItem('jwt')!
            );
            if (res === true) {
                await updateSubDomain({
                    memberId: getMemberId(),
                    subdomain: `${subdomain}.samudai.eth`,
                }).unwrap();
                mixpanel.track('subdomain_claimed', {
                    member_id: getMemberId(),
                    timestamp: new Date().toUTCString(),
                    subdomain: `${subdomain}.samudai.eth`,
                });
                toast('Success', 50000, 'Successfully Claimed', '')();
                onClose?.();
            } else {
                toast('Failure', 5000, 'Something went wrong', '')();
            }
        } catch (err: any) {
            console.log(err);
            toast('Failure', 5000, 'Something went wrong', err?.message)();
        }
    };

    return (
        <Popup className={css.root} onClose={onClose}>
            <h2 className={css.title}>
                <span>🎉</span>
                <span>Claim Subdomain</span>
            </h2>

            <p className={css.text}>
                {type === 'dao' 
                    ? 'Your DAO now has an identity, send it to anyone over the internet.'
                    : 'You now have a unique identity, send it to anyone over the internet.'
                }
            </p>

            <PopupSubtitle 
                className={css.subtitle}
                text="Claim Subdomain" 
            />

            <div className={css.input_container}>
                <Input 
                    className={css.input}
                    value={subdomain}
                    onChange={ev => setSubdomain(ev.target.value)}
                    placeholder={type === 'dao' ? 'yourdaoname' : 'yourname'}
                />
                <div className={clsx(css.text, css.input_text)}>.samudai.eth</div>
            </div>
        
            <button 
                className={css.button} 
                onClick={() => handleMemberClaim()}
            >
                Claim Subdomain
            </button>
        </Popup>
    );
};
