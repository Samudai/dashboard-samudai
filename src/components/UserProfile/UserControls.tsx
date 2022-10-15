import React, { memo } from 'react';
import LinkIcon from 'ui/SVG/LinkIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import styles from './styles/UserControls.module.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
}

const UserControls: React.FC<UserInfoProps> = memo(({ call, feed }) => {
  return (
    <div className={styles.root}>
      {call && (
        <button className={`${styles.btn} ${styles.btnCall}`}>
          <PersonAddIcon />
          <span>Connect</span>
        </button>
      )}
      {feed && (
        <a
          href="/#"
          target="_blank"
          className={`${styles.btn} ${styles.btnFeed}`}
        >
          <LinkIcon />
          <span>Go to feed</span>
        </a>
      )}
    </div>
  );
});

export default UserControls;
