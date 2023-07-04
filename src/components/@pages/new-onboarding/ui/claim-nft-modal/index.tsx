import React from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './claim-nft-modal.module.scss';

interface ClaimNFTModalProps {
    onClose?: () => void;
}

export const ClaimNFTModal: React.FC<ClaimNFTModalProps> = ({ onClose }) => {

    return (
        <Popup className={css.root} onClose={onClose}>
            <h2 className={css.title}>
                <span>🎉</span>
                <span>Claim NFT</span>
            </h2>

            <p className={css.text}>
                You now are eligible for this 1 of 1 exclusive Samudai NFT
            </p>

            <img 
              src={'/img/onboarding/claim-nft.png'}
              alt="screen"
              className={css.screen_image}
            />
        
            <button 
                className={css.button} 
                onClick={() => {}}
            >
                Claim NFT
            </button>
        </Popup>
    );
};
