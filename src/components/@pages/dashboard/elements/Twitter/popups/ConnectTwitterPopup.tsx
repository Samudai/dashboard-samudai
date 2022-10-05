import ConnectTwitter from 'components/@pages/settings/connects/ConnectTwitter';
import Popup from 'components/@popups/components/Popup/Popup';
import styles from '../styles/ConnectTwitterPopup.module.scss'

interface ConnectTwitterPopupProps {
  onClose?: () => void;
}

const ConnectTwitterPopup: React.FC<ConnectTwitterPopupProps> = ({ onClose }) => {
  return (
    <Popup className={styles.root} onClose={onClose}>
      <ConnectTwitter onCloseModal={onClose} />
    </Popup>
  );
};

export default ConnectTwitterPopup;
