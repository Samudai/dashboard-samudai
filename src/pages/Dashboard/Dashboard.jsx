import React from 'react';
import UserProfile from '@components/UserProfile/UserProfile';
import Header from '@components/Header/Header';
import EarnedBadges from '@components/_groups_/Dashboard/EarnedBadges/EarnedBadges';
import Porfolio from '@components/_groups_/Dashboard/Porfolio/Porfolio';
import Skills from '@components/_groups_/Dashboard/Skills/Skills';
import Bounty from '@components/_groups_/Dashboard/Bounty/Bounty';
import ActiveProjects from '@components/_groups_/Dashboard/ActiveProjects/ActiveProjects';
import Tasks from '@components/_groups_/Dashboard/Tasks/Tasks';
import Schedule from '@components/_groups_/Dashboard/Schedule/Schedule';
import SavedJobs from '@components/_groups_/Dashboard/SavedJobs/SavedJobs';
import FavoriteDao from '@components/_groups_/Dashboard/FavoriteDao/FavoriteDao';
import './Dashboard.scss';

const Dashboard = (props) => {
  return (
    <div className="page-dashboard">
      <div className="page-dashboard__profile">
        <UserProfile />
      </div>
      <div className="page-dashboard__content">
        <Header hello />
        <div className="container page-dashboard__container">
          <div className="page-dashboard__table">
            <div className="page-dashboard__row page-dashboard__row_1">
              <div className="page-dashboard__col">
                <EarnedBadges />
                <Porfolio />
                <Skills />
                <Bounty />
              </div>
              <div className="page-dashboard__col">
                <ActiveProjects />
                <Tasks />
              </div>
            </div>
            <div className="page-dashboard__row page-dashboard__row_2">
              <Schedule />
            </div>
            <div className="page-dashboard__row page-dashboard__row_3">
              <div className="page-dashboard__col">
                <SavedJobs />
              </div>
              <div className="page-dashboard__col">
                <FavoriteDao />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
