import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import routes from 'root/router/routes';
import Header from 'components/Header/Header';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from './styles/Messages.module.scss';

const Tabs = {
  Personal: 'personal',
  Clans: 'clans',
  Collaboration: 'collaboration',
};

const Messages: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(Tabs.Personal);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChangeTab = (tab: string) => {
    navigate(tab);
  };
  useEffect(() => {
    for (let tab of Object.values(Tabs)) {
      const regex = new RegExp(`^${routes.messages}/${tab}`, 'i');

      if (regex.test(location.pathname)) {
        setActiveTab(tab);
        break;
      }
    }
  });

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx(styles.container, 'container')}>
        <header className={styles.header}>
          <TabNavigation className={styles.headerTabs}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                active={tab === activeTab}
                onClick={handleChangeTab.bind(null, tab)}
              >
                <span>{tab}</span>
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
