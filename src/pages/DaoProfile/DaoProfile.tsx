import { useState } from 'react';
import { headerTabs } from './DaoProfile_Components/headerTabs';
import DashboardClans from './DaoProfile_Components/subpages/DashboardClans/DashboardClans';
import DashboardProfile from './DaoProfile_Components/subpages/DashboardProfile/DashboardProfile';
import DashboardProjects from './DaoProfile_Components/subpages/DashboardProjects/DashboardProjects';
import clsx from 'clsx';
import Header from 'components/Header/Header';
import UserProfile from 'components/UserProfile/UserProfile';
import Button from 'ui/Button/Button';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import './DaoProfile.scss';

const Dashboard = () => {
  const [tabActive, setTabActive] = useState<string>(headerTabs.Profile);

  const onChangeTab = (tab: string) => {
    setTabActive(tab);
  };

  const isActiveTab = (tab: string) => {
    return tab === tabActive;
  };

  const getSidebarActive = () => {
    return isActiveTab(headerTabs.Profile);
  };

  return (
    <div
      className={clsx('page-dashboard', getSidebarActive() && 'sidebar-active')}
    >
      <div className={'page-dashboard__profile'}>
        <UserProfile />
      </div>
      <div className="page-dashboard__content">
        <Header hello />
        <div className="container page-dashboard__container">
          <header className="page-dashboard__header">
            <TabNavigation>
              {Object.values(headerTabs).map(tab => (
                <TabNavigation.Button
                  key={tab}
                  active={tabActive === tab}
                  onClick={() => setTabActive(tab)}
                >
                  {tab}
                </TabNavigation.Button>
              ))}
            </TabNavigation>
            {isActiveTab(headerTabs.Profile) && (
              <Button color="green">
                <PenIcon />
                <span>Edit Profile</span>
              </Button>
            )}
            {isActiveTab(headerTabs.Projects) && (
              <Button color="green">
                <PlusIcon />
                <span>New Project</span>
              </Button>
            )}
          </header>
          {isActiveTab(headerTabs.Profile) && <DashboardProfile />}
          {isActiveTab(headerTabs.Projects) && <DashboardProjects />}
          {isActiveTab(headerTabs.Clans) && <DashboardClans />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
