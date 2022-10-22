import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import Snapshot from '../icons/Snapshot';
import styles from 'root/components/@popups/ProjectCreate/ProjectCreate.module.scss';
import { changeSnapshot, selectSnapshot } from 'store/features/common/slice';
import {
  useLazyGetLatestDaoForMemberQuery,
  useSnapshotAuthMutation,
} from 'store/services/Login/login';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import TextArea from 'ui/@form/TextArea/TextArea';
import { gcaldao, gcaluser } from 'utils/gcalUrl';
import { discordBot, discordOAuth, gitHubContributor, notionAuth } from 'utils/urls';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

require('dotenv').config();

const ConnectApps: React.FC<ConnectAppsProps> = ({ onNextModal }) => {
  const dispatch = useTypedDispatch();
  const [id, setId] = useState<string>('');
  const [memberId, setMemberId] = useState<string>('');
  const [discordId, setDiscordId] = useState<string>('');
  const [submitBtn, setSubmitBtn] = useState<boolean>(false);
  const [text, setText, trimText, cleartext] = useInput<HTMLTextAreaElement>('');
  const [skip, setSkip] = useState<boolean>(true);
  const [content, setContent] = useState<string>('');
  let timer: ReturnType<typeof setTimeout>;
  const [daoData] = useLazyGetLatestDaoForMemberQuery();
  const [connected, setConnected] = useState<boolean>(false);
  const [botsConnected, setBotsConnected] = useState<boolean>(false);
  const [snapshot, setSnapshot] = useState<boolean>(false);
  const [daoId, setDaoId] = useState<string>('');
  const [snapshotAuth] = useSnapshotAuthMutation();
  const snapshotBool = useTypedSelector(selectSnapshot);

  const handleBot = () => {
    daoData(memberId)
      .unwrap()
      .then((res) => {
        console.log('res:', res.data);
        if (!!res?.data) {
          clearTimeout(timer);
          setDaoId(res.data);
          localStorage.setItem('daoId', res.data);
          setBotsConnected(true);
          setContent('Connected');
          // onNextModal?.();
        } else {
          timer = setTimeout(() => {
            handleBot();
          }, 3000);
        }
      });
  };

  const handleNextAdmin = () => {
    if (snapshot && !!text.trim()) {
      try {
        snapshotAuth({
          daoId,
          snapshot: text.trim(),
        }).then((res) => {
          console.log('res:', res);
          dispatch(changeSnapshot({ snapshot: true }));
          setSnapshot(false);
        });
      } catch (err) {
        console.log(err);
      }
    } else {
      onNextModal?.();
    }
  };
  useEffect(() => {
    function checkUserData() {
      const localData = localStorage.getItem('discord');
      if (!!localData) {
        setConnected(localData === 'true');
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);
  useEffect(() => {
    function checkUserData() {
      let localData = localStorage.getItem('discordId');
      setDiscordId(localData || '');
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
    setDiscordId(localStorage.getItem('discordId') || '');
    setMemberId(parsedData.member_id || '');
    console.log({ parsedData });
  }, []);

  const disabled = connected && ((botsConnected && id === 'admin') || id !== 'admin');

  return (
    <Modal>
      <ModalTitle icon="/img/icons/apps.png" title="Connect to different Apps" />
      <ConnectList className="connect-apps__list">
        <ConnectList.Item
          title="Discord"
          icon={<Discord />}
          onClick={() => {
            const host = encodeURIComponent(window.location.origin + '/discord');
            window.open(discordOAuth(host));
          }}
          disabled={false}
        />
        {id === 'admin' && (
          <ConnectList.Item
            title="Discord Bots"
            icon={<Discord />}
            content={content}
            onClick={() => {
              const host = encodeURIComponent(window.location.origin + '/bot');
              window.open(discordBot(host), '_blank');
              setSkip(false);
              setContent('Fetching data...');
              setTimeout(() => {
                handleBot();
              }, 20000);
            }}
            disabled={!!discordId && !daoId}
          />
        )}

        <>
          <ConnectList.Item
            title="Google Calendar"
            icon="/img/socials/google-calendar.svg"
            onClick={() => {
              id !== 'admin'
                ? window.open(gcaluser(), '_blank')
                : window.open(gcaldao(), '_blank');
            }}
            disabled={!disabled}
          />
          <ConnectList.Item
            title="Github"
            icon={<Github />}
            onClick={() => {
              const host = encodeURIComponent(window.location.origin + '/githubuser');
              window.open(gitHubContributor(host));
            }}
            disabled={!disabled}
          />
          <ConnectList.Item
            title="Notion"
            icon={<Notion />}
            onClick={() => {
              const host = encodeURIComponent(window.location.origin + '/notion');
              window.open(notionAuth(host));
            }}
            disabled={!disabled}
          />
          {id === 'admin' && (
            <>
              {!snapshot ? (
                <ConnectList.Item
                  title="SnapShot"
                  icon={<Snapshot />}
                  onClick={() => {
                    setSnapshot(true);
                  }}
                  disabled={!disabled}
                />
              ) : (
                <ul className={styles.row}>
                  <div
                    style={{
                      width: '100%',
                      overflowY: 'scroll',
                      position: 'relative',
                    }}
                  >
                    <button
                      style={{
                        position: 'absolute',
                        top: '28px',
                        right: '3px',
                        color: 'wheat',
                        width: '60px',
                      }}
                      onClick={() => {
                        text.length ? handleNextAdmin() : setSnapshot(false);
                      }}
                    >
                      {!text.length ? 'Cancel' : 'Submit'}
                    </button>
                    <TextArea
                      placeholder="Type text..."
                      className={styles.textarea}
                      value={text}
                      onChange={setText}
                    />
                  </div>
                </ul>
              )}
            </>
          )}
        </>
      </ConnectList>
      {id !== 'admin' && !!discordId && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton title="Next" onClick={onNextModal} />
        </div>
      )}
      {id === 'admin' && !!discordId && !!daoId && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton title="Next" onClick={onNextModal} />
        </div>
      )}
      {/* {id === 'admin' && !!discordId && !daoId && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton
            title="Connect Discord Bots"
            disabled={!skip}
            onClick={() => {
              const host = encodeURIComponent(window.location.origin + '/bot');
              window.open(discordBot(host), '_blank');
              setSkip(false);
              setTimeout(() => {
                handleBot();
              }, 20000);
            }}
          />
        </div>
      )} */}
    </Modal>
  );
};
export default ConnectApps;
