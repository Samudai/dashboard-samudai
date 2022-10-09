import { useEffect, useState } from 'react';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectActiveDao, selectGcal } from 'store/features/common/slice';
import { useLazyGetConnectedQuery } from 'store/services/Settings/settings';
import { useTypedSelector } from 'hooks/useStore';
import GcalIntegration from 'components/@pages/settings/GcalIntegration';
import IntegrationsConnectItem from 'components/@pages/settings/IntegrationsConnectItem';
import ConnectSnapchat from 'components/@pages/settings/connects/ConnectSnapchat';
import ConnectTwitter from 'components/@pages/settings/connects/ConnectTwitter';
import styles from 'styles/pages/integrations.module.scss';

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
  const [getConnections] = useLazyGetConnectedQuery();
  const gcalConnected = useTypedSelector(selectGcal);
  useEffect(() => {
    getConnections(activeDao)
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
  }, [activeDao]);

  return (
    <SettingsLayout>
      <ul className={styles.list}>
        <IntegrationsConnectItem
          name="Discord"
          icon="/img/socials/discord.svg"
          isConnected={list.discord.connected}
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
          contentModal={<ConnectSnapchat />}
          isConnected={list.snapshot.connected}
          value={list.snapshot.value}
        />
        <GcalIntegration
          name="Google Calendar"
          icon="/img/socials/google-calendar.svg"
          isConnected={list.snapshot.connected || gcalConnected}
          value={list.snapshot.value}
        />
        <IntegrationsConnectItem
          name="Notion"
          icon="/img/socials/notion.svg"
          isConnected={list.notion.connected}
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
    </SettingsLayout>
  );
};

export default Integrations;
