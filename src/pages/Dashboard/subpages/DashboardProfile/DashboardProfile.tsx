import {
  Bounty,
  EarnedBadges,
  FavoriteDao,
  SavedJobs,
  Skills,
} from 'components/@widgets';
import './DashboardProfile.scss';

const DashboardProfile: React.FC = (props) => (
  <div className="page-dashboard-profile__table">
    <div className="page-dashboard-profile__left">
      <EarnedBadges />
      <Skills />
      <Bounty />
    </div>
    <div className="page-dashboard-profile__right">
      <SavedJobs />
      <FavoriteDao />
    </div>
    {/* <div className="page-dashboard__col">
      <ActiveProjects />
      <Tasks />
    </div>  */}
    {/* <div className="page-dashboard__row page-dashboard__row_2">
    <Schedule /> 
  </div> */}
  </div>
);

export default DashboardProfile;
