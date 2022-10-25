import { useEffect, useState } from 'react';
import axios from 'axios';
import ContributorLayout from 'root/layouts/ContributorLayout/ContributorLayout';
import routes from 'root/router/routes';
import useRequest from 'hooks/useRequest';
import Header from 'components/Header/Header';
import UserCard from 'components/UserCard/UserCard';
import BackButton from 'ui/@buttons/Back/Back';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { IConnectList } from 'utils/types/Connections';
import styles from 'styles/pages/connections.module.scss';
import ConnectionItem from './ConnectionItem';

enum TabType {
  Requests,
  Connected,
}

const Connections: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.Connected);
  const [connections, setConnections] = useState<IConnectList>({} as IConnectList);

  const [fetchConnections, loading] = useRequest(async () => {
    const { data } = await axios.get<IConnectList>('/mockup/connections.json');
    if (!data) return;
    setConnections(data);
  });

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <ContributorLayout>
      <Header hello className={styles.header} />
      <div className={styles.container}>
        <RouteHeader className={styles.routeHeader} title="Connections">
          <BackButton className={styles.back} to={routes.profile} title="Back" />
        </RouteHeader>
        <TabNavigation className={styles.nav}>
          <TabNavigation.Button
            className={styles.navButton}
            active={activeTab === TabType.Connected}
            onClick={() => setActiveTab(TabType.Connected)}
          >
            <span className={styles.navName}>Connected</span>
          </TabNavigation.Button>
          <TabNavigation.Button
            className={styles.navButton}
            active={activeTab === TabType.Requests}
            onClick={() => setActiveTab(TabType.Requests)}
          >
            {connections.requests?.length && <span className={styles.navLabel}></span>}
            <span className={styles.navName}>Requests</span>
            {connections.requests?.length && (
              <span className={styles.navCount}>{connections.requests.length}</span>
            )}
          </TabNavigation.Button>
        </TabNavigation>
        <div className={styles.list}>
          <ul className={styles.cards}>
            {/* <ConnectionItem items={connections.connected} /> */}
            {activeTab === TabType.Connected &&
              connections.connected?.map((user) => (
                <ConnectionItem key={user.id} data={user} />
                // <UserCard
                //   className={styles.card}
                //   key={user.id}
                //   user={user}
                //   controls={
                //     <div className={styles.controls}>
                //       <Button color="green" className={styles.controlsButton}>
                //         <span>Profile</span>
                //       </Button>
                //       <Button className={styles.controlsButton}>
                //         <span>Message</span>
                //       </Button>
                //     </div>
                //   }
                // />
              ))}
            {activeTab === TabType.Requests &&
              connections.requests?.map((user) => (
                <ConnectionItem key={user.id} data={user} />
                // <UserCard
                //   className={styles.card}
                //   key={user.id}
                //   user={user}
                //   controls={
                //     <div className={styles.controls}>
                //       <Button color="green" className={styles.controlsButton}>
                //         <span>Profile</span>
                //       </Button>
                //       <Button className={styles.controlsButton}>
                //         <span>Confirm</span>
                //       </Button>
                //     </div>
                //   }
                // />
              ))}
          </ul>
        </div>
      </div>
    </ContributorLayout>
  );
};

export default Connections;
