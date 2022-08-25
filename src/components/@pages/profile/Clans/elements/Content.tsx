import { IClanInfo } from 'root/@types/Clan';
import Block from 'components/Block/Block';
import Hat from './Hat';
import styles from '../styles/Content.module.scss';
import ClanProjects from '../widgets/ClanProjects';
import ClanBadges from '../widgets/ClanBadges';
import ClanMembers from '../widgets/ClanMembers';
import ClanSkills from '../widgets/ClanSkills';
import ClanApplications from '../widgets/ClanApplications';
import ClanReviews from '../widgets/ClanReviews';
import ClanBounty from '../widgets/ClanBounty';

interface ContentProps {
  clan: IClanInfo;
}

const Content: React.FC<ContentProps> = ({ clan }) => {
  return (
    <div className={styles.root}>
      <Block className={styles.inner}>
        <Hat clan={clan} />
        <div className={styles.content}>
          <div className={styles.row}>
            <div className={styles.col}>
              <ClanProjects projects={clan.projects} />
            </div>
            <div className={styles.col}>
              <ClanBadges earnedBadges={clan.earned_badges} />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.col}>
              <ClanMembers 
                admin={clan.admin}
                members={clan.members}
              />
            </div>
            <div className={styles.col}>
              <ClanBounty bounty={clan.total_bounty} />
            </div>
          </div>
          <div className={styles.row}>
            <ClanSkills skills={clan.skills} />
          </div>
          <div className={styles.row}>
            <div className={styles.col}>
              <ClanApplications applications={clan.applications} />
            </div>
            <div className={styles.col}>
              <ClanReviews reviews={clan.reviews} />
            </div>
          </div>
        </div>
      </Block>
    </div>
  );
};

export default Content;
