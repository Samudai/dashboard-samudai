import Bounty from 'components/@widgets/Bounty/Bounty';
import EarnedBadges from 'components/@widgets/EarnedBadges/EarnedBadges';
import FavoriteDao from 'components/@widgets/FavoriteDao/FavoriteDao';
import SavedJobs from 'components/@widgets/SavedJobs/SavedJobs';
import Skills from 'components/@widgets/Skills/Skills';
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
