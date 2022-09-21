import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import { useGetLatestDaoForMemberQuery } from 'store/services/Login/login';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

require('dotenv').config();

const ConnectApps: React.FC<ConnectAppsProps> = ({ onNextModal }) => {
  const [id, setId] = useState<string>('');
  const [memberId, setMemberId] = useState<string>('');
  const [discordId, setDiscordId] = useState<string>('');
  const [skip, setSkip] = useState<boolean>(true);
  const { data } = useGetLatestDaoForMemberQuery(memberId, {
    skip,
    pollingInterval: 10000,
  });

  let timerId: any

  var  throttleFunction  =  function (func: any, delay: number) {
    // If setTimeout is already scheduled, no need to do anything
    if (timerId) {
      return
    }
  
    // Schedule a setTimeout after delay seconds
    timerId  =  setTimeout(function () {
      func()
      
      // Once setTimeout function execution is finished, timerId = undefined so that in <br>
      // the next scroll event function execution can be scheduled by the setTimeout
      timerId  =  undefined;
    }, delay)
  }

  const handleBot = () => {
    console.count(`${data}`)
    if (!!data?.data) {
      onNextModal?.();
    } else {
      handleBot();
    }
  };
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
            window.open(process.env.REACT_APP_DISCORD_OAUTH2_LINK, '_self');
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
              throttleFunction(handleBot, 10000);
            }}
          />
        </div>
      )}
    </Modal>
  );
};
export default ConnectApps;
