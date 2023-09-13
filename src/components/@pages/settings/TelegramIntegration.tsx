import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectAccess, selectActiveDao } from 'store/features/common/slice';
import { useUpdateGeneratedTelegramIdMutation } from 'store/services/Settings/settings';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import ConnectIcon from 'ui/SVG/ConnectIcon';
import DisconnectIcon from 'ui/SVG/DisconnectIcon';
import styles from './styles/IntegrationsConnectItem.module.scss';
import { randomHexStringGenerator } from 'utils/idGenerator';
import { getMemberId } from 'utils/utils';
import css from './styles/TelegramIntegration.module.scss';
import QRCode from "react-qr-code";
import Button from 'ui/@buttons/Button/Button';
import CopyIcon from 'ui/SVG/CopyIcon';
import { toast } from 'utils/toast';
import OTPInput from 'ui/@form/OTPInput/OTPInput';

enum PopupPage {
    GENERATE_LINK = 'generate_link',
    GENERATE_OTP = 'generate_otp',
}

interface IntegrationsConnectItemProps {
    icon: string;
    name: string;
    isConnected?: boolean;
    contentModal?: React.ReactNode;
    value: string;
    contributor?: boolean;
}

const TelegramIntegration: React.FC<IntegrationsConnectItemProps> = ({
    icon,
    name,
    contentModal,
    isConnected,
    value,
    contributor,
}) => {
    const [page, setPage] = useState<PopupPage>(PopupPage.GENERATE_LINK);
    const [otp, setOtp] = useState('');

    const connectModal = usePopup();
    const activeDAO = useTypedSelector(selectActiveDao);
    const [updateGeneratedTelegram] = useUpdateGeneratedTelegramIdMutation();
    const memberId = getMemberId();

    const telegram_link = 'https://t.me/samudai/124asf';

    const handleCopy = (text: string, type: 'link' | 'otp') => {
        navigator.clipboard.writeText(text);
        return toast('Success', 2000, type === 'link' ? 'Telegram Link Copied' : 'OTP Copied', '')();
    };

    const handleConnect = async () => {
        if (isConnected) {
            // disconnect telegram integration
        } else {
            connectModal.open();
        }
    }

    const handleGenerateOtp = async () => {
        try {
            // Generate otp integration
            setOtp('');
            setPage(PopupPage.GENERATE_OTP)
        } catch (err) {
            console.log(err);
            toast('Failure', 2000, 'Failed to generate otp', '');
        }
    }

    const handleVerify = async () => {
        try {
            // Verify otp integration
            connectModal.close();
        } catch (err) {
            console.log(err);
            toast('Failure', 2000, 'Failed to verify otp', '');
        }
    }

    return (
        <div className={styles.root}>
            <div className={styles.wrapper}>
                <div className={styles.icon}>
                    <img src={icon} alt="icon" />
                </div>
                <p className={styles.name}>{name}</p>
                <div className={styles.right}>
                    {!!isConnected && <p className={styles.username}>{value}</p>}
                    <button className={styles.connectBtn} onClick={handleConnect}>
                        {!!isConnected ? <DisconnectIcon /> : <ConnectIcon />}
                        <span>{!!isConnected ? 'Disconnect' : 'Connect'}</span>
                    </button>
                </div>
            </div>
            <PopupBox active={connectModal.active} onClose={connectModal.close}>
                <Popup className={css.popup}>
                    <div className={css.container}>
                        <img className={css.img} src={icon} alt="icon" />
                        <div className={css.title}>Connect Telegram</div>
                        {page === PopupPage.GENERATE_LINK && (
                            <>
                                <span className={css.sub_title}>
                                    This link will take you to Telegram and Install the Samudai Bot.
                                </span>
                                <div className={css.qr_container}>
                                    <QRCode value={telegram_link} className={css.qr} />
                                </div>
                                <div className={css.text_container}>
                                    <span>or try this</span>
                                    <div className={css.copy_text}>
                                        <span>{telegram_link}</span>
                                        <div className={css.copy_text_seperate} />
                                        <CopyIcon onClick={() => handleCopy(telegram_link, 'link')} />
                                    </div>
                                </div>
                                <Button
                                    className={css.btn}
                                    color='orange'
                                    onClick={handleGenerateOtp}
                                >
                                    Generate OTP
                                </Button>
                            </>
                        )}
                        {page === PopupPage.GENERATE_OTP && (
                            <>
                                <span className={css.sub_title}>Enter the OTP in the chat with Samudai Bot.</span>
                                <div className={css.otp_container}>
                                    <OTPInput length={6} value='otp' disabled />
                                    <div className={css.copy_otp}>
                                        <CopyIcon onClick={() => handleCopy('123456', 'otp')} />
                                    </div>
                                </div>
                                <Button
                                    className={css.btn}
                                    color='orange'
                                    onClick={handleVerify}
                                >
                                    Verify
                                </Button>
                            </>
                        )}
                    </div>
                </Popup>
            </PopupBox>
        </div>
    );
};

export default TelegramIntegration;
