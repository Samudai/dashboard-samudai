import { useEffect } from 'react';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import { selectGcal } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import GcalIntegration from 'components/@pages/settings/GcalIntegration';
import IntegrationsConnectItem from 'components/@pages/settings/IntegrationsConnectItem';
import ConnectSnapchat from 'components/@pages/settings/connects/ConnectSnapchat';
import ConnectTwitter from 'components/@pages/settings/connects/ConnectTwitter';
import styles from 'styles/pages/integrations.module.scss';

interface IntegrationsProps {}

const Integrations: React.FC<IntegrationsProps> = (props) => {
  const gcalConnected = useTypedSelector(selectGcal);
  return (
    <SettingsLayout>
      <ul className={styles.list}>
        <IntegrationsConnectItem
          name="Discord"
          icon="/img/socials/discord.svg"
          isConnected
        />
        <IntegrationsConnectItem
          name="Gnosis"
          icon="/img/providers/gnosis.svg"
          isConnected
        />
        <IntegrationsConnectItem
          name="Snapshot"
          icon={require('components/@signup/icons/Snapshot.jpeg')}
          contentModal={<ConnectSnapchat />}
        />
        <GcalIntegration
          name="Google Calendar"
          icon="/img/socials/google-calendar.svg"
          isConnected={gcalConnected}
        />
        <IntegrationsConnectItem
          name="Notion"
          icon="/img/socials/notion.svg"
          isConnected
        />
        <IntegrationsConnectItem
          name="Twitter"
          icon="/img/socials/twitter.svg"
          contentModal={<ConnectTwitter />}
        />
      </ul>
    </SettingsLayout>
  );
};

export default Integrations;
