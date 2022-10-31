import { Member, TeamMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Rating from 'ui/Rating/Rating';
import LocationIcon from 'ui/SVG/LocationIcon';
import MedalIcon from 'ui/SVG/MedalIcon';
import ChartIcons from 'ui/SVG/chart';
import { IUser } from 'utils/types/User';
import styles from '../styles/TeamUser.module.scss';

interface TeamUserProps {
  user: TeamMemberResponse;
}

const TeamUser: React.FC<TeamUserProps> = ({ user }) => {
  console.log(user);
  return (
    <div className={styles.root}>
      <p className={styles.date}>
        {/* Member since {dayjs(user.created_at).format('DD, MMM YYYY')} */}
        Member since {dayjs().format('DD, MMM YYYY')}
      </p>
      <div className={styles.user}>
        <div className={styles.userImg}>
          <img
            src={user?.member?.profile_picture || '/mockup/img/header-avatar.png'}
            alt="avatar"
            className="img-cover"
          />
        </div>
        <h5 className={styles.userName}>
          {user?.member?.name || user?.member?.username}
        </h5>
        {/* <p className={styles.userProf}>{user?.member?.member_id}</p> */}
        <p className={styles.userId}>@{user?.member?.username}</p>
      </div>
      <div className={styles.data}>
        {/* <div className={styles.dataLeft}>
          <p className={styles.dataSubtitle}>
            Rating <span className={styles.dataRating}>{` 4 `}</span>
          </p>
          <div className={styles.dataDown}>
            <p className={styles.dataLabel}>5.0</p>
            <Rating rate={5} className={styles.dataStars} />
          </div>
        </div> */}
        <div className={styles.dataRight}>
          <p className={styles.dataTask}>26</p>
          <p className={styles.dataSubtitle}>Tasks</p>
        </div>
      </div>
      <ul className={styles.info}>
        {/* <li className={styles.infoItem}>
          <LocationIcon className={styles.infoIcon} data-green />
          <p className={styles.infoValue}>{`user.location`}</p>
        </li>
        <li className={styles.infoItem}>
          <MedalIcon className={styles.infoIcon} data-orange />
          <p className={styles.infoValue}>Сredibility score in community : 200</p>
        </li> */}
        <li className={clsx(styles.infoItem, styles.infoItemRole)}>
          <ChartIcons.User className={styles.infoIcon} data-lavender />
          <p className={styles.infoValue}>{`user.role`} Role</p>
        </li>
      </ul>
    </div>
  );
};

export default TeamUser;
