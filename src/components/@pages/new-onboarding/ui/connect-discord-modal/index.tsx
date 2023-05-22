import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Sprite from 'components/sprite';
import React from 'react';
import { DiscordIcons } from '../icons/discord-icons';
import css from './connect-discord-modal.module.scss';

interface ConnectDiscordModalProps {

}

export const ConnectDiscordModal: React.FC<ConnectDiscordModalProps> = (props) => {
    return (
        <Popup className={css.connect}>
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
                                
            <button className={css.discordBtn}>
                <Sprite url="/img/sprite.svg#inline-discord" />
                <span>Connect Discord</span>
            </button>
        </Popup>
    );
}