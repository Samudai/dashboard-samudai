import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import { useLazyGetLatestDaoForMemberQuery } from 'store/services/Login/login';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

require('dotenv').config();

const ConnectApps: React.FC<ConnectAppsProps> = ({ onNextModal }) => {
  const [id, setId] = useState<string>('');
  const [memberId, setMemberId] = useState<string>('');
  const [discordId, setDiscordId] = useState<string>('');
  const [discord1, setDiscord1] = useState<boolean>(false);
  const [skip, setSkip] = useState<boolean>(true);
  let timer: ReturnType<typeof setTimeout>;
  const [daoData] = useLazyGetLatestDaoForMemberQuery();

  const handleBot = () => {
    daoData(memberId).then((res) => {
      console.log('res:', res);
      if (!!res?.data) {
        clearTimeout(timer);
        onNextModal?.();
      } else {
        timer = setTimeout(() => {
          handleBot();
        }, 10000);
      }
    });
  };

  useEffect(() => {
    function checkUserData() {
      let localData = localStorage.getItem('signUp');
      let parsedData = JSON.parse(localData!);
      setDiscordId(parsedData?.discord?.id || '');
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);
  useEffect(() => {
    console.log('useEffect');
    let localData = localStorage.getItem('signUp');
    let parsedData = JSON.parse(localData!);
    setId(parsedData.account_type);
    setDiscordId(parsedData?.discord?.id || '');
    setMemberId(parsedData.member_id || '');
    console.log({ parsedData });
  }, []);

  return (
    <Modal>
      <ModalTitle icon="/img/icons/apps.png" title="Connect to different Apps" />
      <ConnectList className="connect-apps__list">
        <ConnectList.Item
          title="Discord"
          icon={<Discord />}
          onClick={() => {
            window.open(process.env.REACT_APP_DISCORD_OAUTH2_LINK);
          }}
        />
        <ConnectList.Item title="Github" icon={<Github />} onClick={() => null} />
        <ConnectList.Item title="Notion" icon={<Notion />} onClick={() => null} />
      </ConnectList>
      {id !== 'admin' && !!discordId && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton title="Next" onClick={onNextModal} />
        </div>
      )}
      {id === 'admin' && !!discordId && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton
            title="Connect Discord Bots"
            disabled={!skip}
            onClick={() => {
              // const localData = localStorage.getItem('signUp');
              // let storedData = { ...JSON.parse(localData!), bots: true };
              // localStorage.setItem('signUp', JSON.stringify(storedData));
              window.open(process.env.REACT_APP_DISCORD_BOT, '_blank');
              setSkip(false);
              handleBot();
            }}
          />
        </div>
      )}
    </Modal>
  );
};
export default ConnectApps;
