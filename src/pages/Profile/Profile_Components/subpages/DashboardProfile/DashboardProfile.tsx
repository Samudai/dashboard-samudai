import ActiveProjects from 'components/@widgets/ActiveProjects/ActiveProjects';
import Bounty from 'components/@widgets/Bounty/Bounty';
import EarnedBadges from 'components/@widgets/EarnedBadges/EarnedBadges';
import FavoriteDao from 'components/@widgets/FavoriteDao/FavoriteDao';
import Reviews from 'components/@widgets/Reviews/Reviews';
import SavedJobs from 'components/@widgets/SavedJobs/SavedJobs';
import Skills from 'components/@widgets/Skills/Skills';
import SocialPortfolio from 'components/@widgets/SocialPortfolio/SocialPortfolio';
import UpcomingEvents from 'components/@widgets/UpcomingEvents/UpcomingEvents';
import './DashboardProfile.scss';

const DashboardProfile: React.FC = (props) => (
  <div className="page-dashboard-profile__table">
    <div className="page-dashboard-profile__left">
      <SocialPortfolio />
      <Skills />
      <UpcomingEvents />
      <SavedJobs />
      <Bounty />
    </div>
    <div className="page-dashboard-profile__right">
      <EarnedBadges />
      <ActiveProjects />
      <Reviews className='profile-reviews' />
      <FavoriteDao />
    </div>
  </div>
);

export default DashboardProfile;
