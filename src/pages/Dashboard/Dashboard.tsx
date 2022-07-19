import Header from 'components/Header/Header';
import UserProfile from 'components/UserProfile/UserProfile';
import {
  ActiveProjects,
  Bounty,
  EarnedBadges,
  FavoriteDao,
  SavedJobs,
  Schedule,
  Skills,
  Tasks,
  UserPortfolio,
} from 'components/@widgets';
import './Dashboard.scss';

const Dashboard = () => {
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
                <UserPortfolio />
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
