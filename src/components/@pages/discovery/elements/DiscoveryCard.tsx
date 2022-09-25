import { useNavigate } from 'react-router-dom';
import { DiscoveryUser } from 'utils/types/Discovery';
import clsx from 'clsx';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import Button from 'ui/@buttons/Button/Button';
import BookIcon from 'ui/SVG/BookIcon';
import ProfileUsersIcon from 'ui/SVG/ProfileUsersIcon';
import RoundedDollarIcon from 'ui/SVG/RoundedDollarIcon';
import UserInfo from 'ui/UserInfo/UserInfo';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from '../styles/DiscoveryCard.module.scss';

interface DiscoveryCardProps {
  type: 'dao' | 'profile';
  data: DiscoveryUser;
}

const DiscoveryCard: React.FC<DiscoveryCardProps> = ({ type, data }) => {
  const navigate = useNavigate();

  const handleClickButton = () => {
    if (type === 'dao') {
      navigate(replaceParam(routes.dashboard, 'id', data.dao_id));
    } else {
      // Navigate to user
    }
  };

  return (
    <div className={clsx(styles.root, styles[type])}>
      <div className={styles.wrapper}>
        <header className={styles.head}>
          {/* <UserInfo data={data.user} className={styles.user} /> */}
          <Button color="green" className={styles.headBtn} onClick={handleClickButton}>
            <span>{type === 'dao' ? 'View' : 'Profile'}</span>
          </Button>
        </header>
        <div className={styles.body}>
          <ul className={styles.info}>
            {type === 'dao' && (
              <li className={styles.infoItem}>
                <p className={styles.infoTitle}>Open Bounties</p>
                <div className={styles.infoRow}>
                  <RoundedDollarIcon className={styles.infoIcon} data-clr-orange />
                  <p className={styles.infoValue}>{data.open_bounties}</p>
                </div>
              </li>
            )}
            {type === 'dao' && (
              <li className={styles.infoItem}>
                <p className={styles.infoTitle}>Team Size</p>
                <div className={styles.infoRow}>
                  <ProfileUsersIcon className={styles.infoIcon} data-clr-lavender />
                  <p className={styles.infoValue}>{data.team_size}</p>
                </div>
              </li>
            )}
            {/* {type === "profile" && <li className={styles.infoItem}>
              <ul className={styles.infoSkills}>
                {data.user.skills.slice(0, 2).map(skill => (
                  <UserSkill className={styles.infoSkillsItem} skill={skill} key={skill.id} />
                ))}
              </ul>
            </li>} */}
            <li className={styles.infoItem}>
              <p className={styles.infoTitle}>Ongoing Projects</p>
              <div className={styles.infoRow}>
                <BookIcon className={styles.infoIcon} data-clr-green />
                <p className={styles.infoValue}>{data.projects_count}</p>
              </div>
            </li>
            {type === 'profile' && (
              <li className={styles.infoItem}>
                <p className={styles.infoTitle}>Bounty Earned</p>
                <div className={styles.infoRow}>
                  <RoundedDollarIcon className={styles.infoIcon} data-clr-orange />
                  <p className={styles.infoValue}>
                    ${(data.bounty_earned / 1000).toFixed(0)}K
                  </p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryCard;
