import Reviews from 'components/@pages/dashboard/elements/Reviews/Reviews';
import ActiveProjects from 'components/@pages/profile/elements/ActiveProjects';
import Bounty from 'components/@pages/profile/elements/Bounty';
import EarnedBadges from 'components/@pages/profile/elements/EarnedBadges';
import FavoriteDao from 'components/@pages/profile/elements/FavoriteDao/FavoriteDao';
import SavedJobs from 'components/@pages/profile/elements/SavedJobs/SavedJobs';
import Skills from 'components/@pages/profile/elements/Skills';
import SocialPortfolio from 'components/@pages/profile/elements/SocialPortfolio';
import UpcomingEvents from 'components/@pages/profile/elements/UpcomingEvents';
import styles from '../styles/Profile.module.scss';

const Profile: React.FC = (props) => (
  <div className={styles.table}>
    <div className={styles.tableLeft}>
      <SocialPortfolio />
      <Skills />
      <UpcomingEvents />
      <SavedJobs />
      <Bounty />
    </div>
    <div className={styles.tableRight}>
      <EarnedBadges />
      <ActiveProjects />
      <Reviews className={styles.profileReviews} />
      <FavoriteDao />
    </div>
  </div>
);

export default Profile;
