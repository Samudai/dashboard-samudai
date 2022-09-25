import React from 'react';
import { Outlet } from 'react-router-dom';
import clsx from 'clsx';
import useTabs from 'hooks/useTabs';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from 'styles/pages/messages.module.scss';

const Tabs = {
  Personal: '',
  Clans: 'clans',
  Collaboration: 'collaboration',
};

const Messages: React.FC = () => {
  const { activeTab, navigate } = useTabs(Tabs);

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx(styles.container, 'container')}>
        <header className={styles.header}>
          <TabNavigation className={styles.headerTabs}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                active={activeTab === tab}
                onClick={() => navigate(tab)}
              >
                <span>{tab || 'personal'}</span>
              </TabNavigation.Button>
            ))}
          </TabNavigation>
          <Button color="green" className={styles.headerBtn}>
            <PlusIcon />
            <span>Create New</span>
          </Button>
        </header>
        <div className={styles.chat}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Messages;
