import SettingsLayout from 'root/layouts/settings/settings.layout';
import IntegrationsConnectItem from 'components/@pages/settings/IntegrationsConnectItem';
import ConnectSnapchat from 'components/@pages/settings/connects/ConnectSnapchat';
import ConnectTwitter from 'components/@pages/settings/connects/ConnectTwitter';
import styles from 'styles/pages/integrations.module.scss';

interface IntegrationsProps {}

const Integrations: React.FC<IntegrationsProps> = (props) => {
  return (
    <SettingsLayout>
      <ul className={styles.list}>
        <IntegrationsConnectItem name="Discord" icon="/img/socials/discord.svg" isConnected />
        <IntegrationsConnectItem name="Gnosis" icon="/img/providers/gnosis.svg" isConnected />
        <IntegrationsConnectItem
          name="Snapchat"
          icon="/img/socials/snapchat.svg"
          contentModal={<ConnectSnapchat />}
        />
        <IntegrationsConnectItem
          name="Google Calendar"
          icon="/img/socials/google-calendar.svg"
          isConnected
        />
        <IntegrationsConnectItem name="Notion" icon="/img/socials/notion.svg" isConnected />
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
