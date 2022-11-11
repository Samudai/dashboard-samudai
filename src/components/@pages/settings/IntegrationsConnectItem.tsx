import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess, selectActiveDao } from 'store/features/common/slice';
import {
  useDeleteGitHubMutation,
  useDeleteNotionMutation,
} from 'store/services/Settings/settings';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import ConnectIcon from 'ui/SVG/ConnectIcon';
import DisconnectIcon from 'ui/SVG/DisconnectIcon';
import { cutText } from 'utils/format';
import { toast } from 'utils/toast';
import { gitHubContributor, notionAuth } from 'utils/urls';
import { getMemberId } from 'utils/utils';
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
  value: value1,
}) => {
  const [deleteNotion] = useDeleteNotionMutation();
  const [deleteGitHub] = useDeleteGitHubMutation();
  const { active, open, close: handleClose } = usePopup();
  const [isConnectedState, setIsConnectedState] = useState(false);
  const [value, setValue] = useState<string>('');
  const navigate = useNavigate();
  const activeDao = useTypedSelector(selectActiveDao);
  const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;
  require('dotenv').config();

  useEffect(() => {
    setIsConnectedState(isConnected || false);
    setValue(value1);
  }, [isConnected, value1]);

  useEffect(() => {
    function checkUserData() {
      if (localStorage.getItem('git-user') === 'true') {
        setIsConnectedState(true);
      } else if (localStorage.getItem('git-user') === 'false') {
        setIsConnectedState(false);
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);

  const handleConnect = async () => {
    if (!isConnectedState) {
      if (name === 'Notion' || name === 'Github' || name === 'Gnosis') {
        if (name === 'Notion') {
          const host = encodeURIComponent(window.location.origin + '/notion');
          window.open(notionAuth(host));
        } else if (name === 'Github') {
          const host = encodeURIComponent(window.location.origin + '/githubuser');
          window.open(gitHubContributor(host));
        } else if (name === 'Gnosis') {
          if (!access)
            return toast(
              'Failure',
              5000,
              'error',
              'You do not have access to this DAO'
            )();
          navigate(`/${activeDao}/payments`);
        }
      } else {
        if (!access)
          return toast('Failure', 5000, 'error', 'You do not have access to this DAO')();
        open();
      }
    } else {
      if (name === 'Notion') {
        await deleteNotion(getMemberId()).unwrap();
        setIsConnectedState(false);
      } else if (name === 'Github') {
        await deleteGitHub(getMemberId()).unwrap();
        localStorage.removeItem('git user');
        setIsConnectedState(false);
      }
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
          {!!value && <p className={styles.username}>{cutText(value, 30)}</p>}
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
              setConnected: setIsConnectedState,
            })}
        </Popup>
      </PopupBox>
    </li>
  );
};

export default IntegrationsConnectItem;
