import React from 'react';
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
}

const IntegrationsConnectItem: React.FC<IntegrationsConnectItemProps> = ({
  icon,
  name,
  contentModal,
  isConnected,
}) => {
  const { active, open, close: handleClose } = usePopup();

  const handleConnect = () => {
    if (!isConnected) {
      open();
    }
  };
  const handleVerify = () => {
    isConnected = true;
  };

  return (
    <li className={styles.root}>
      <div className={styles.wrapper}>
        <div className={styles.icon}>
          <img src={icon} alt="icon" />
        </div>
        <p className={styles.name}>{name}</p>
        <div className={styles.right}>
          {isConnected && <p className={styles.username}>@alenawilliams01</p>}
          <button className={styles.connectBtn} onClick={handleConnect}>
            {isConnected ? <DisconnectIcon /> : <ConnectIcon />}
            <span>{isConnected ? 'Disconnect' : 'Connect'}</span>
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
