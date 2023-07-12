import React, { useEffect } from 'react';
import { NFTClaim } from '@samudai_xyz/web3-sdk';
import { selectProvider } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import { toast } from 'utils/toast';
import css from './claim-nft-modal.module.scss';
import {Biconomy} from "@biconomy/mexa";
import { ethers } from 'ethers';

interface ClaimNFTModalProps {
    onClose?: () => void;
}

export const ClaimNFTModal: React.FC<ClaimNFTModalProps> = ({ onClose }) => {
    const provider = useTypedSelector(selectProvider);
    const biconomy = new Biconomy(provider!,{apiKey: "NqGz-pwn3.87fdd991-3a8b-48a6-950c-99a806ccf2a9", debug: true});
    let ethersProvider = new ethers.providers.Web3Provider(biconomy);

    const handleClaim = async () => {
        try {
            const sdk = new NFTClaim(process.env.REACT_APP_ENV!);
            const res = await sdk.claimNFT(provider!, 0);
            if (res === true) {
                // await updateSubDomain({
                //     memberId: getMemberId(),
                //     subdomain: `${subdomain}.samudai.eth`,
                // }).unwrap();
                toast('Success', 50000, 'Successfully Claimed', '')();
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

            <div id="bueno-embed-container" style={{ zIndex: 99 }} />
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
