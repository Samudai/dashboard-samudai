import React, { useEffect } from 'react';
import Confetti from 'react-confetti';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { NFTClaim } from '@samudai_xyz/web3-sdk';
import { ethers } from 'ethers';
import {
    changeContributorProgress,
    selectContributorProgress,
    selectProvider,
} from 'store/features/common/slice';
import {
    useUpdateClaimNFTRequestMutation,
    useUpdateContributorProgressMutation,
} from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import css from './claim-nft-modal.module.scss';
import mixpanel from 'utils/mixpanel/mixpanelInit';

interface ClaimNFTModalProps {
    onClose?: () => void;
}

export const ClaimNFTModal: React.FC<ClaimNFTModalProps> = ({ onClose }) => {
    const provider = useTypedSelector(selectProvider);
    const contributorProgress = useTypedSelector(selectContributorProgress);
    const [updateContributorProgress] = useUpdateContributorProgressMutation();
    const [claimNFTRequest] = useUpdateClaimNFTRequestMutation();
    const dispatch = useTypedDispatch();
    const memberId = getMemberId();
    const [confetti, setConfetti] = React.useState<boolean>(false);

    const handleClaim = async () => {
        try {
            // const sdk = new NFTClaim(process.env.REACT_APP_ENV!);
            // provider and phase of mint (0,1,2,3 ...)
            // const res = await sdk.claimNFT(provider!, 0);

            const res = await claimNFTRequest({ memberId }).unwrap();

            if (res.data) {
                // await updateSubDomain({
                //     memberId: getMemberId(),
                //     subdomain: `${subdomain}.samudai.eth`,
                // }).unwrap();
                toast(
                    'Success',
                    50000,
                    'Successfully Claimed',
                    'You will be receiving an airdrop soon.'
                )();
                setConfetti(true);

                if (!contributorProgress.nft_claim) {
                    updateContributorProgress({
                        memberId: getMemberId(),
                        itemId: ActivityEnums.ContributorItems.NFT_CLAIM,
                    })
                        .unwrap()
                        .then(() => {
                            dispatch(
                                changeContributorProgress({
                                    contributorProgress: {
                                        ...contributorProgress,
                                        nft_claim: true,
                                    },
                                })
                            );
                            mixpanel.track('contributor_nft_claim', {
                                member_id: getMemberId(),
                                timestamp: new Date().toUTCString(),
                            });
                            mixpanel.track('contributor_onboarding_finish', {
                                member_id: getMemberId(),
                                timestamp: new Date().toUTCString(),
                            });
                        })
                        .catch((err) => console.log(err));
                }
                onClose?.();
            } else {
                toast('Failure', 5000, 'Something went wrong', '')();
            }
        } catch (err: any) {
            //Address already claimed subdomain
            toast('Failure', 5000, 'Something went wrong', err?.reason || err?.message)();
        }
    };

    return (
        <Popup className={css.root} onClose={onClose}>
            <Confetti
                gravity={0.4}
                run={confetti}
                numberOfPieces={4000}
                {...{
                    width: 10000,
                    height: 10000,
                }}
            />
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

            <span className={css.screen_message}>We disperse NFTs weekly to all our users. We are working on it to make it faster</span>
        </Popup>
    );
};
