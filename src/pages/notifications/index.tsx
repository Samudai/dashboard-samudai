import { Outlet } from 'react-router-dom';
import clsx from 'clsx';
import useTabs from 'hooks/useTabs';
import Header from 'components/Header/Header';
import { NfInfo, NfList } from 'components/notifications/elements';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from 'styles/pages/notifications.module.scss';

const Tabs = {
  Payments: '',
  Reviews: 'reviews',
  Messages: 'messages',
};

const Notifications = () => {
  const { activeTab, navigate } = useTabs(Tabs);
  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx(styles.container, 'container')}>
        <header className={styles.head}>
          <TabNavigation className={styles.navigation}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                className={styles.navigationTab}
                active={tab === activeTab}
                onClick={() => navigate(tab)}
              >
                <span>{tab || 'payments'}</span>
              </TabNavigation.Button>
            ))}
          </TabNavigation>
        </header>
        <div className={styles.info}>
          <NfInfo />
        </div>
        <NfList className={styles.body}>
          <Outlet />
        </NfList>
      </div>
    </div>
  );
};

export default Notifications;
