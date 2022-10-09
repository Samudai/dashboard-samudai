import React, { useEffect, useState } from 'react';
import usePopup from 'hooks/usePopup';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import ConnectIcon from 'ui/SVG/ConnectIcon';
import DisconnectIcon from 'ui/SVG/DisconnectIcon';
import styles from './styles/IntegrationsConnectItem.module.scss';

interface IntegrationsConnectItemProps {
  icon: string;
  name: string;
  isConnected?: boolean;
  contentModal?: React.ReactNode;
  value: string;
}

const IntegrationsConnectItem: React.FC<IntegrationsConnectItemProps> = ({
  icon,
  name,
  contentModal,
  isConnected,
  value,
}) => {
  const { active, open, close: handleClose } = usePopup();
  const [isConnectedState, setIsConnectedState] = useState(false);

  useEffect(() => {
    setIsConnectedState(isConnected || false);
  }, [isConnected]);

  const handleConnect = () => {
    if (!isConnected) {
      open();
    }
  };
  const handleVerify = () => {
    setIsConnectedState(true);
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
              handleConnect: handleVerify,
            })}
        </Popup>
      </PopupBox>
    </li>
  );
};

export default IntegrationsConnectItem;
