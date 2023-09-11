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
    const { active, open, close: handleClose } = usePopup();
    const [isConnectedState, setIsConnectedState] = useState(isConnected);
    const activeDAO = useTypedSelector(selectActiveDao);
    const [updateGeneratedTelegram] = useUpdateGeneratedTelegramIdMutation();
    const memberId = getMemberId();

    useEffect(() => {
        setIsConnectedState(!!isConnected);
    }, [isConnected]);


    const handleConnect = () => {
        if (!isConnectedState) {
            const generatedTelegramId = randomHexStringGenerator()
            const message = 'Please send this message to configure Telegram Bot : ' + generatedTelegramId

            updateGeneratedTelegram({ memberId, generatedTelegramId })
            .unwrap()
            .then((res) => {
                console.log(res);
            });
        } else {
            
        }
    };

    return (
        <li className={styles.root}>
            <div className={styles.wrapper}>
                <div className={styles.icon}>
                    <img src={icon} alt="icon" />
                </div>
                <p className={styles.name}>{name}</p>
                <div className={styles.right}>
                    {isConnectedState && <p className={styles.username}>{value}</p>}
                    <button className={styles.connectBtn} onClick={handleConnect}>
                        {isConnectedState ? <DisconnectIcon /> : <ConnectIcon />}
                        <span>{isConnectedState ? 'Disconnect' : 'Connect'}</span>
                    </button>
                </div>
            </div>
            <PopupBox active={active} onClose={handleClose}>
                <Popup className={styles.popup}>
                    {React.isValidElement(contentModal) &&
                        React.cloneElement(contentModal as React.ReactElement<any>, {
                            onCloseModal: handleClose,
                        })}
                </Popup>
            </PopupBox>
        </li>
    );
};

export default TelegramIntegration;
