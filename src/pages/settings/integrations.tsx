import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectActiveDao, selectGcal, selectNotion } from 'store/features/common/slice';
import { useLazyGetConnectedQuery } from 'store/services/Settings/settings';
import { useTypedSelector } from 'hooks/useStore';
import GcalIntegration from 'components/@pages/settings/GcalIntegration';
import IntegrationsConnectItem from 'components/@pages/settings/IntegrationsConnectItem';
import ConnectSnapshot from 'components/@pages/settings/connects/ConnectSnapshot';
import ConnectTwitter from 'components/@pages/settings/connects/ConnectTwitter';
import styles from 'styles/pages/integrations.module.scss';
import Loader from 'components/Loader/Loader';
import { getSettingsPages } from './utils/settings-pages';
import React from 'react';

interface IntegrationsProps {}

interface connectedList {
  discord: {
    connected: boolean;
    value: string;
  };
  twitter: {
    connected: boolean;
    value: string;
  };
  snapshot: {
    connected: boolean;
    value: string;
  };
  gcal: {
    connected: boolean;
    value: string;
  };
  notion: {
    connected: boolean;
    value: string;
  };
  gnosis: {
    connected: boolean;
    value: string;
  };
}

const Integrations: React.FC<IntegrationsProps> = (props) => {
  const [list, setList] = useState<connectedList>({
    discord: {
      connected: false,
      value: '',
    },
    twitter: {
      connected: false,
      value: '',
    },
    snapshot: {
      connected: false,
      value: '',
    },
    gcal: {
      connected: false,
      value: '',
    },
    notion: {
      connected: false,
      value: '',
    },
    gnosis: {
      connected: false,
      value: '',
    },
  });

  const activeDao = useTypedSelector(selectActiveDao);
  const { daoid } = useParams();
  const [notionConnected, setNotionConnected] = useState(false);
  const [getConnections, { isLoading }] = useLazyGetConnectedQuery();
  const gcalConnected = useTypedSelector(selectGcal);

  useEffect(() => {
    getConnections(daoid!)
      .unwrap()
      .then((res) => {
        res?.data?.forEach((item) => {
          switch (item.pluginType) {
            case 'gnosis':
              setList((prev) => ({
                ...prev,
                gnosis: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
            case 'discord':
              setList((prev) => ({
                ...prev,
                discord: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
            case 'twitter':
              setList((prev) => ({
                ...prev,
                twitter: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
            case 'snapshot':
              setList((prev) => ({
                ...prev,
                snapshot: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
            case 'gcal':
              setList((prev) => ({
                ...prev,
                gcal: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
            case 'notion':
              setList((prev) => ({
                ...prev,
                notion: {
                  connected: item.connected,
                  value: item.connected ? item.value! : '',
                },
              }));
              break;
          }
        });
        console.log(list);
      })
      .catch(() => {
        console.log('error');
      });
  }, [daoid]);

  useEffect(() => {
    function checkUserData() {
      const connectedApp = 'notion';
      const localData = localStorage.getItem(connectedApp);
      if (!!localData) {
        setNotionConnected(localData === 'true');
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);

  return (
    <React.Fragment>
      {
        isLoading ? (
          <Loader />
        )
          : (
            <ul className={styles.list}>
              <IntegrationsConnectItem
                name="Discord"
                icon="/img/socials/discord.svg"
                isConnected
                value={list.discord.value}
              />
              <IntegrationsConnectItem
                name="Gnosis"
                icon="/img/providers/gnosis.svg"
                isConnected={list.gnosis.connected}
                value={list.discord.value}
              />
              <IntegrationsConnectItem
                name="Snapshot"
                icon={require('components/@signup/icons/Snapshot.jpeg')}
                contentModal={<ConnectSnapshot />}
                isConnected={list.snapshot.connected}
                value={list.snapshot.value}
              />
              <GcalIntegration
                name="Google Calendar"
                icon="/img/socials/google-calendar.svg"
                isConnected={list.gcal.connected || gcalConnected}
                value={list.gcal.value}
              />
              <IntegrationsConnectItem
                name="Notion"
                icon="/img/socials/notion.svg"
                isConnected={list.notion.connected || notionConnected}
                value={list.notion.value}
              />
              <IntegrationsConnectItem
                name="Twitter"
                icon="/img/socials/twitter.svg"
                contentModal={<ConnectTwitter />}
                isConnected={list.twitter.connected}
                value={list.twitter.value}
              />
            </ul>
          )
      }
    </React.Fragment>
  );
};

export default Integrations;
