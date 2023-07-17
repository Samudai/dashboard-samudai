import React, { useEffect } from 'react';
import { NFTClaim } from '@samudai_xyz/web3-sdk';
import { ethers } from 'ethers';
import { changeContributorProgress, selectContributorProgress, selectProvider } from 'store/features/common/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import { toast } from 'utils/toast';
import css from './claim-nft-modal.module.scss';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { useUpdateContributorProgressMutation } from 'store/services/userProfile/userProfile';
import { getMemberId } from 'utils/utils';

interface ClaimNFTModalProps {
    onClose?: () => void;
}

export const ClaimNFTModal: React.FC<ClaimNFTModalProps> = ({ onClose }) => {
    const provider = useTypedSelector(selectProvider);
    const contributorProgress = useTypedSelector(selectContributorProgress);
    const [updateContributorProgress] = useUpdateContributorProgressMutation();
    const dispatch = useTypedDispatch();

    const handleClaim = async () => {
        try {
            const sdk = new NFTClaim(process.env.REACT_APP_ENV!);
            // provider and phase of mint (0,1,2,3 ...)
            const res = await sdk.claimNFT(provider!, 0);
            if (res === true) {
                // await updateSubDomain({
                //     memberId: getMemberId(),
                //     subdomain: `${subdomain}.samudai.eth`,
                // }).unwrap();
                toast('Success', 50000, 'Successfully Claimed', '')();
                if (!contributorProgress.nft_claim) {
                    updateContributorProgress({memberId: getMemberId(), itemId: ActivityEnums.ContributorItems.NFT_CLAIM})
                    .unwrap()
                    .then(() => {
                        dispatch(changeContributorProgress({
                            contributorProgress: {...contributorProgress, nft_claim: true}
                        }))
                    })
                    .catch((err) => console.log(err))
                }
                onClose?.();
            } else {
                toast('Failure', 5000, 'Something went wrong', 'False')();
            }
        } catch (err: any) {
            //Address already claimed subdomain
            toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
        }
    };

    return (
        <Popup className={css.root} onClose={onClose}>
            <h2 className={css.title}>
                <span>🎉</span>
                <span>Claim NFT</span>
            </h2>

            <p className={css.text}>You now are eligible for this 1 of 1 exclusive Samudai NFT</p>

            <img src={'/img/onboarding/claim-nft.png'} alt="screen" className={css.screen_image} />

            <button
                className={css.button}
                onClick={() => {
                    handleClaim();
                }}
            >
                Claim NFT
            </button>
        </Popup>
    );
};
