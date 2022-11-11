import { Member, TeamMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Rating from 'ui/Rating/Rating';
import LocationIcon from 'ui/SVG/LocationIcon';
import MedalIcon from 'ui/SVG/MedalIcon';
import ChartIcons from 'ui/SVG/chart';
import SkillList from 'ui/SkillList/SkillList';
import { IUser } from 'utils/types/User';
import styles1 from '../styles/TeamInfo.module.scss';
import styles from '../styles/TeamUser.module.scss';

interface TeamUserProps {
  user: TeamMemberResponse;
}

const TeamUser: React.FC<TeamUserProps> = ({ user }) => {
  console.log(user);
  return (
    <div className={styles.root}>
      {/* <p className={styles.date}>
        Member since {dayjs(user.created_at).format('DD, MMM YYYY')}
        Member since {dayjs().format('DD, MMM YYYY')}
      </p> */}
      <div className={styles.user}>
        <div className={styles.userImg}>
          <img
            src={user?.member?.profile_picture || '/img/icons/user-4.png'}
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
          <p className={styles.dataTask}>
            {user?.projects?.filter((val) => val.access !== 'hidden')?.length}
          </p>
          <p className={styles.dataSubtitle}>Projects</p>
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
          <>
            {/* <ChartIcons.User className={styles.infoIcon} data-lavender /> */}
            {/* <div style={{ display: 'flex', flexDirection: 'column' }}>
              <p
                className={styles.infoValue}
                style={{
                  textAlign: 'center',
                  font: '500 16px/1.25 "Lato", sans-serif',
                  color: '#ddc3f5',
                }}
              >
                Roles
              </p>
              {user?.role?.map((val) => (
                <div style={{ marginTop: '5px', marginLeft: '5px' }}>
                  <p className={styles.infoValue}>{val.name}</p>
                </div>
              ))}
            </div> */}

            <li className={styles1.skills}>
              <h3
                className={styles1.title}
                style={{ textAlign: 'center', color: '#ddc3f5' }}
              >
                Roles
              </h3>
              <div style={{ marginLeft: '22px' }}>
                {user?.role && user?.role.length > 0 ? (
                  <SkillList
                    className={styles1.skillsList}
                    skills={user?.role.map((val) => val.name)}
                    hideCross
                  />
                ) : (
                  <p className={styles1.noInfo}>No Roles.</p>
                )}
              </div>
              {/* <SkillList className={styles.skillsList} skills={[] || user.skills} /> */}
            </li>
          </>
          {/* <p className={styles.infoValue}>{`user.role`} Role {user?.role?.}</p> */}
        </li>
      </ul>
    </div>
  );
};

export default TeamUser;
