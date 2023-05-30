import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Sprite from 'components/sprite';
import React from 'react';
import { DiscordIcons } from '../icons/discord-icons';
import css from './connect-discord-modal.module.scss';
import DiscordConnectButton from 'pages/onboarding/DiscordConnectButton';

interface ConnectDiscordModalProps {
    onClose?: () => void;
}

export const ConnectDiscordModal: React.FC<ConnectDiscordModalProps> = ({onClose}) => {
    return (
        <Popup className={css.connect} onClose={onClose}>
            <PopupTitle 
                icon="/img/icons/create-form.png"
                title="Connect Discord"
            />

            <p className={css.text}>
                Get samudai sub-domain ENS free when you connect your DAOs discord
            </p>

            <div className={css.blocks}>
                <DiscordIcons />
            </div>

            <div className={css.btn_container}>
                <DiscordConnectButton />
            </div>           
        </Popup>
    );
}