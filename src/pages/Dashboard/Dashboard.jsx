import React from 'react';
import UserProfile from '@components/UserProfile/UserProfile';
import Header from '@components/Header/Header';
import './Dashboard.scss';

const Dashboard = (props) => {
  return (
    <div className="page-dashboard">
      <div className="page-dashboard__profile">
        <UserProfile />
      </div>
      <div className="page-dashboard__content">
        <Header hello />
        <div className="page-dashboard__table">
          <div className="page-dashboard__row">
            <div className="page-dashboard__col"></div>
            <div className="page-dashboard__col"></div>
          </div>
          <div className="page-dashboard__row"></div>
          <div className="page-dashboard__row">
            <div className="page-dashboard__col"></div>
            <div className="page-dashboard__col"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;