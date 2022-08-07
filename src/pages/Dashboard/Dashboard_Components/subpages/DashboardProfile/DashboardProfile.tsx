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
  </div>
);

export default DashboardProfile;
