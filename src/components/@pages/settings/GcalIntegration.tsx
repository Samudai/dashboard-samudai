import React from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import ConnectIcon from 'ui/SVG/ConnectIcon';
import DisconnectIcon from 'ui/SVG/DisconnectIcon';
import { gcalInit } from 'utils/calendar/googleCal';
import { gcaldao } from 'utils/gcalUrl';
import styles from './styles/IntegrationsConnectItem.module.scss';

interface IntegrationsConnectItemProps {
  icon: string;
  name: string;
  isConnected?: boolean;
  contentModal?: React.ReactNode;
  value: string;
}

const GcalIntegration: React.FC<IntegrationsConnectItemProps> = ({
  icon,
  name,
  contentModal,
  isConnected,
  value,
}) => {
  const { active, open, close: handleClose } = usePopup();
  const activeDAO = useTypedSelector(selectActiveDao);
  const { daoid } = useParams();
  const handleConnect = () => {
    if (!isConnected) {
      localStorage.setItem('daoId', daoid!);
      console.log(gcaldao());
      alert(gcaldao());
      window.open(gcaldao(), '_blank');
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
          {isConnected && <p className={styles.username}>{value}</p>}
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
            })}
        </Popup>
      </PopupBox>
    </li>
  );
};

export default GcalIntegration;
