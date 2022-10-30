import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import Snapshot from '../icons/Snapshot';
import { Gnosis } from '@samudai_xyz/web3-sdk';
import styles from 'root/components/@popups/ProjectCreate/ProjectCreate.module.scss';
import {
  changeGnosis,
  changeSnapshot,
  selectProvider,
  selectSnapshot,
} from 'store/features/common/slice';
import {
  useConnectAppsSendMutation,
  useLazyGetLatestDaoForMemberQuery,
  useSnapshotAuthMutation,
} from 'store/services/Login/login';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import TextArea from 'ui/@form/TextArea/TextArea';
import { gcaldao, gcaluser } from 'utils/gcalUrl';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { discordBot, discordOAuth, gitHubContributor, notionAuth } from 'utils/urls';
import { getMemberId } from 'utils/utils';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

require('dotenv').config();

const ConnectApps: React.FC<ConnectAppsProps> = ({ onNextModal }) => {
  const dispatch = useTypedDispatch();
  const [id, setId] = useState<string>('');
  const providerEth = useTypedSelector(selectProvider);
  const [memberId, setMemberId] = useState<string>('');
  const [discordId, setDiscordId] = useState<string>('');
  const [submitBtn, setSubmitBtn] = useState<boolean>(false);
  const [text, setText, trimText, cleartext] = useInput<HTMLTextAreaElement>('');
  const [gtext, setGText, trimGText, cleargtext] = useInput<HTMLTextAreaElement>('');
  const [skip, setSkip] = useState<boolean>(true);
  const [next, setNext] = useState<boolean>(false);
  const [content, setContent] = useState<string>('');
  let timer: ReturnType<typeof setTimeout>;
  const [daoData] = useLazyGetLatestDaoForMemberQuery();
  const [connected, setConnected] = useState<boolean>(false);
  const [botsConnected, setBotsConnected] = useState<boolean>(false);
  const [snapshot, setSnapshot] = useState<boolean>(false);
  const [gnosis, setGnosis] = useState<boolean>(false);
  const [daoId, setDaoId] = useState<string>('');
  const [snapshotAuth] = useSnapshotAuthMutation();
  const [connectApps] = useConnectAppsSendMutation();
  const snapshotBool = useTypedSelector(selectSnapshot);

  const handleBot = async () => {
    daoData(memberId)
      .unwrap()
      .then(async (res) => {
        console.log('res:', res.data);
        if (!!res?.data) {
          clearTimeout(timer);
          setDaoId(res.data);
          localStorage.setItem('daoId', res.data);
          await connectApps({
            memberId: getMemberId(),
            stepId: 'INTEGRATIONS',
            value: {
              'discord bot': res.data,
            },
          }).unwrap();
          setContent('Connected');
          setBotsConnected(true);
          // onNextModal?.();
        } else {
          timer = setTimeout(() => {
            handleBot();
          }, 3000);
        }
      });
  };

  const handleNextAdmin = async (val: string) => {
    if (val === 'snapshot' && snapshot && !!text.trim()) {
      try {
        await snapshotAuth({
          daoId,
          snapshot: text.trim(),
        })
          .then((res) => {
            console.log('res:', res);
            dispatch(changeSnapshot({ snapshot: true }));
          })
          .then(async () =>
            connectApps({
              memberId: getMemberId(),
              stepId: 'INTEGRATIONS',
              value: {
                snapshot: text.trim(),
              },
            })
              .unwrap()
              .catch((err) => console.error(err))
          );
        setSnapshot(false);
      } catch (err) {
        console.log(err);
      }
    } else if (gnosis && gtext.trim()) {
      let chainId: number = await providerEth!
        .getNetwork()
        .then((network) => network.chainId);
      const gnosis = new Gnosis(providerEth!, chainId);
      const res = await gnosis.verifySafe(gtext.trim());
      if (res) {
        await connectApps({
          memberId: getMemberId(),
          stepId: 'INTEGRATIONS',
          value: {
            gnosis: gtext.trim(),
          },
        }).unwrap();
        dispatch(changeGnosis({ gnosis: true }));
        setGnosis(false);
      } else {
        toast('Failure', 5000, 'Failed to verify Gnosis Safe address', '');
      }
    }
  };

  useEffect(() => {
    const val: any = sessionStorage.getItem('apps');
    const apps = JSON.parse(val);
    if (apps.length > 0) {
      const obj: any = {};
      apps?.forEach((i: any) => {
        const a = Object.keys(i).map((key) => {
          return key;
        });
        const valu = i[a[0]];
        obj[a[0]] = valu;
      });
      if (obj?.snapshot) {
        dispatch(changeSnapshot({ snapshot: true }));
        setSnapshot(false);
      }
      if (obj?.gnosis) {
        dispatch(changeGnosis({ gnosis: true }));
        setGnosis(false);
      }
      if (localStorage.account_type === 'contributor') {
        if (obj?.discord) {
          setConnected(true);
          setNext(true);
        }
      } else {
        setConnected(true);
        console.log(obj);
        if (obj?.['discord bot']) {
          setBotsConnected(true);
          setNext(true);
          localStorage.setItem('daoId', obj['discord bot']);
        }
      }
    }
  }, []);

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
    let localData = localStorage.getItem('signUp');
    let parsedData = JSON.parse(localData!);
    setId(parsedData.account_type);
    setDiscordId(localStorage.getItem('discordId') || '');
    setMemberId(parsedData.member_id || '');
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
            mixpanel.track('connect_discord', {
              step: 'connect_apps',
              member_id: getMemberId(),
              type_of_member: localStorage.account_type,
              timestamp: new Date().toUTCString(),
            });
            const host = encodeURIComponent(window.location.origin + '/discord');
            window.open(discordOAuth(host));
          }}
          disabled={connected}
        />
        {id === 'admin' && (
          <ConnectList.Item
            title="Discord Bot"
            icon={<Discord />}
            content={content}
            onClick={() => {
              setContent('Fetching data...');
              const host = encodeURIComponent(window.location.origin + '/bot');
              window.open(discordBot(host), '_blank');
              setSkip(false);
              setTimeout(() => {
                handleBot();
              }, 20000);
            }}
            disabled={!connected}
          />
        )}

        <>
          <ConnectList.Item
            title="Google Calendar"
            icon="/img/socials/google-calendar.svg"
            onClick={() => {
              mixpanel.track('connect_google_calendar', {
                step: 'connect_apps',
                member_id: getMemberId(),
                type_of_member: localStorage.account_type,
                timestamp: new Date().toUTCString(),
              });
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
              mixpanel.track('connect_github', {
                step: 'connect_apps',
                member_id: getMemberId(),
                type_of_member: localStorage.account_type,
              });
              const host = encodeURIComponent(window.location.origin + '/githubuser');
              window.open(gitHubContributor(host));
            }}
            disabled={!disabled}
          />
          <ConnectList.Item
            title="Notion"
            icon={<Notion />}
            onClick={() => {
              mixpanel.track('connect_notion', {
                step: 'connect_apps',
                member_id: getMemberId(),
                type_of_member: localStorage.account_type,
                timestamp: new Date().toUTCString(),
              });
              const host = encodeURIComponent(window.location.origin + '/notion');
              window.open(notionAuth(host));
            }}
            disabled={!disabled}
          />
          {id === 'admin' && (
            <>
              {!gnosis ? (
                <ConnectList.Item
                  title="Gnosis"
                  icon={<Notion />}
                  onClick={() => {
                    mixpanel.track('connect_gnosis', {
                      step: 'connect_apps',
                      member_id: getMemberId(),
                      type_of_member: localStorage.account_type,
                      timestamp: new Date().toUTCString(),
                    });
                    setGnosis(true);
                  }}
                  disabled={!disabled}
                />
              ) : (
                <ul className={styles.row}>
                  <div
                    style={{
                      width: '100%',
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
                        gtext.length ? handleNextAdmin('gnosis') : setGnosis(false);
                      }}
                    >
                      {!gtext.length ? 'Cancel' : 'Add'}
                    </button>
                    <TextArea
                      placeholder="Type Safe Address..."
                      className={styles.textarea}
                      value={gtext}
                      onChange={setGText}
                    />
                  </div>
                </ul>
              )}
              {!snapshot ? (
                <ConnectList.Item
                  title="SnapShot"
                  icon={<Snapshot />}
                  onClick={() => {
                    mixpanel.track('connect_snapshot', {
                      step: 'connect_apps',
                      member_id: getMemberId(),
                      type_of_member: localStorage.account_type,
                      timestamp: new Date().toUTCString(),
                    });
                  }}
                  disabled={!disabled}
                />
              ) : (
                <ul className={styles.row}>
                  <div
                    style={{
                      width: '100%',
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
                        handleNextAdmin('snapshot');
                      }}
                    >
                      {!text.length ? 'Cancel' : 'Add'}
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
      {((id !== 'admin' && !!discordId) || (id !== 'admin' && next)) && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton
            title="Next"
            onClick={() => {
              mixpanel.track('start_as', {
                user_type: id,
              });
              mixpanel.time_event('connected_apps_contributor');
              onNextModal?.();
            }}
          />
        </div>
      )}
      {((id === 'admin' && !!discordId && !!daoId) || (id === 'admin' && next)) && (
        <div className="modal-controls connect-apps__controls">
          <ControlButton
            title="Next"
            onClick={() => {
              mixpanel.track('start_as', {
                user_type: id,
              });
              mixpanel.time_event('connected_apps_admin');
              onNextModal?.();
            }}
          />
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
