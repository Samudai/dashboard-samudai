import React from 'react';
import clsx from 'clsx';
import { IUser } from 'utils/types/User';
import Rating from 'ui/Rating/Rating';
import LocationIcon from 'ui/SVG/LocationIcon';
import MedalIcon from 'ui/SVG/MedalIcon';
import ChartIcons from 'ui/SVG/chart';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from '../styles/UserProfileDetails.module.scss';

interface UserProfileDetailsProps {
  profile: IUser | null;
}

const UserProfileDetails: React.FC<UserProfileDetailsProps> = ({ profile }) => {
  if (!profile) return null;

  return (
    <React.Fragment>
      <div className={styles.title}>User Profile Details</div>
      <div className={styles.main}>
        <div className={styles.left}>
          <div className={styles.userImg}>
            <img src={profile.avatar} alt="avatar" className="img-cover" />
          </div>
          <p className={styles.userName}>{profile.fullname}</p>
          <p className={styles.userProff}>Senior UI Designer</p>
          <p className={styles.userLink}>@{profile.link}</p>
        </div>
        <div className={styles.right}>
          <p className={clsx(styles.userRating, styles[profile.rating[0].toLowerCase()])}>
            Rating: <strong>{profile.rating}</strong>
          </p>
          <div className={styles.rate}>
            <p className={styles.rateLabel}>5.0</p>
            <Rating className={styles.rateRating} rate={5.0} />
          </div>
          <ul className={styles.info}>
            <li className={styles.infoItem}>
              <LocationIcon className={styles.infoIcon} />
              <p className={styles.infoValue}>{profile.location}</p>
            </li>
            <li className={styles.infoItem}>
              <MedalIcon className={styles.infoIcon} />
              <p className={styles.infoValue}>Сredibility score in community : 200</p>
            </li>
            <li className={styles.infoItem}>
              <ChartIcons.Contributors className={styles.infoIcon} />
              <p className={styles.infoValue}>{profile.role} Role</p>
            </li>
          </ul>
        </div>
      </div>
      <h5 className={styles.subtitle}>Bio</h5>
      <p className={styles.text}>
        I live in any area that drives experience — whether it’s initial exploration,
        critically refining user flows and functionality, or polishing the visuals. I help
        businesses develop their product and iterate quickly to deliver meaningful,
        successful results.
      </p>
      <h5 className={styles.subtitle}>Skills</h5>
      {/* <div className={styles.skills}>
        <ul className={styles.skillsList}>
          {profile.skills.map((skill) => (
            <UserSkill key={skill.id} className={styles.skillsItem} skill={skill} />
          ))}
        </ul>
      </div> */}
      <h5 className={styles.subtitle}>
        Tips/Bounty <strong>$154,00</strong>
      </h5>
    </React.Fragment>
  );
};

export default UserProfileDetails;
