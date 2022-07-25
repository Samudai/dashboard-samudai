import { useState } from 'react';
import { headerTabs } from './deps/headerTabs';
import DashboardClans from './subpages/DashboardClans/DashboardClans';
import DashboardProfile from './subpages/DashboardProfile/DashboardProfile';
import DashboardProjects from './subpages/DashboardProjects/DashboardProjects';
import clsx from 'clsx';
import {
  ActiveProjects,
  Bounty,
  EarnedBadges,
  FavoriteDao,
  SavedJobs,
  Schedule,
  Skills,
  Tasks,
} from 'components/@widgets';
import Header from 'components/Header/Header';
import UserProfile from 'components/UserProfile/UserProfile';
import Button from 'ui/Button/Button';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import './Dashboard.scss';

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
            <TabNavigation
              data={Object.keys(headerTabs)}
              value={tabActive}
              onChange={onChangeTab}
            />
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
