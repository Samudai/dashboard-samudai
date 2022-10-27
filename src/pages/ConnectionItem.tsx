import { Key } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import styles from 'components/@pages/discovery/styles/DiscoveryCard.module.scss';
import Button from 'ui/@buttons/Button/Button';
import Select from 'ui/@form/Select/Select';
import BookIcon from 'ui/SVG/BookIcon';
import RoundedDollarIcon from 'ui/SVG/RoundedDollarIcon';
import UserInfo from 'ui/UserInfo/ConnectionUserInfo';
import UserSkill from 'ui/UserSkill/UserSkill';
import { IConnection } from 'utils/types/Connections';
import styles1 from 'styles/pages/connections.module.scss';

interface DiscoverySelectProps {
  data: any;
  handleChange?: (item: any) => void;
}

const ConnectionItem: React.FC<DiscoverySelectProps> = ({ data, handleChange }) => {
  const navigate = useNavigate();
  return (
    <div
      className={clsx(styles.root, styles[''])}
      onClick={() => navigate(`/${data.member_id}/profile`)}
    >
      <div className={styles.wrapper}>
        <div className={styles.body}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '20px',
            }}
          >
            <UserInfo
              data={{
                member_id: data?.member_id || '',
                username: data?.username || '',
                profile_picture: data?.profile_picture || '',
                name: data?.name || '',
              }}
              removeRating
              className={styles.user}
            />
            <div className={styles1.hideButton}>
              <Button color="green" className={styles1.controlsButton}>
                <span>Profile</span>
              </Button>
              <Button className={styles1.controlsButton}>
                <span>Message</span>
              </Button>
            </div>
          </div>
          <ul className={styles.info}>
            {
              <li className={styles.infoItem}>
                <ul className={styles.infoSkills}>
                  {data?.skills?.slice(0, 2).map((skill: any) => (
                    <UserSkill
                      className={styles.infoSkillsItem}
                      skill={skill}
                      key={skill}
                      hideCross
                    />
                  ))}
                </ul>
              </li>
            }
            <li className={styles.infoItem}>
              <p className={styles.infoTitle}>Ongoing Projects</p>
              <div className={styles.infoRow}>
                <BookIcon className={styles.infoIcon} data-clr-green />
                <p className={styles.infoValue}>{data.projects}</p>
              </div>
            </li>
            {
              <li className={styles.infoItem}>
                <p className={styles.infoTitle}>Bounty Earned</p>
                <div className={styles.infoRow}>
                  <RoundedDollarIcon className={styles.infoIcon} data-clr-orange />
                  <p className={styles.infoValue}>${(data.bounty / 1000).toFixed(0)}K</p>
                </div>
              </li>
            }
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ConnectionItem;
