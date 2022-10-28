import React, { useState } from 'react';
import GcalIntegration from 'components/@pages/settings/GcalIntegration';
import IntegrationsConnectItem from 'components/@pages/settings/IntegrationsConnectItem';
import styles from 'styles/pages/settings-connected-apps.module.scss';
import IntegrationsCeramic from 'components/@pages/settings/IntegrationsCeramic';

interface ConnectedAppsProps {}

interface connectedList {
  discord: {
    connected: boolean;
    value: string;
  };
  gcal: {
    connected: boolean;
    value: string;
  };
  github: {
    connected: boolean;
    value: string;
  };
  notion: {
    connected: boolean;
    value: string;
  };
}

const ConnectedApps: React.FC<ConnectedAppsProps> = (props) => {
  const [ceramic, setCeramic] = useState('');

  const [list, setList] = useState<connectedList>({
    discord: {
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
    github: {
      connected: false,
      value: '',
    },
  });

  return (
    <div className={styles.root}>
      <ul className={styles.links}>
        <IntegrationsConnectItem
          name="Discord"
          icon="/img/socials/discord.svg"
          isConnected={list.discord.connected}
          value={list.discord.value}
        />
        <GcalIntegration
          name="Google Calendar"
          icon="/img/socials/google-calendar.svg"
          isConnected={list.gcal.connected || false}
          value={list.gcal.value}
        />
        <IntegrationsConnectItem
          name="Github"
          icon="/img/socials/github-2.svg"
          isConnected={false}
          value={list.notion.value}
        />
        <IntegrationsConnectItem
          name="Notion"
          icon="/img/socials/notion.svg"
          isConnected={list.notion.connected || false}
          value={list.notion.value}
        />
        <IntegrationsCeramic 
          name="Ceramic"
          icon="/img/socials/ceramic.png"
          isConnected={false}
          value={ceramic}
          onChange={setCeramic}
        />
      </ul>
    </div>
  );
};

export default ConnectedApps;
