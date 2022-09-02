import ActiveProjects from 'components/@widgets/ActiveProjects/ActiveProjects';
import Bounty from 'components/@widgets/Bounty/Bounty';
import EarnedBadges from 'components/@widgets/EarnedBadges/EarnedBadges';
import FavoriteDao from 'components/@widgets/FavoriteDao/FavoriteDao';
import Reviews from 'components/@pages/dashboard/elements/Reviews/Reviews';
import SavedJobs from 'components/@widgets/SavedJobs/SavedJobs';
import Skills from 'components/@widgets/Skills/Skills';
import SocialPortfolio from 'components/@widgets/SocialPortfolio/SocialPortfolio';
import UpcomingEvents from 'components/@widgets/UpcomingEvents/UpcomingEvents';
import styles from './Profile.module.scss';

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
