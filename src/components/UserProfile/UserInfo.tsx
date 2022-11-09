import { memo } from 'react';
import { selectUserData } from 'store/features/user/slice';
import { getMemberByIdResponse } from 'store/services/userProfile/model';
import { useTypedSelector } from 'hooks/useStore';
import styles from './styles/UserInfo.module.scss';

interface IProps {
  userData: getMemberByIdResponse;
}
const UserInfo: React.FC<IProps> = memo(({ userData }) => {
  const user = userData?.data?.member;

  return user ? (
    <div className={styles.root}>
      <div className={styles.image}>
        <img src={user?.profile_picture || '/img/icons/user-4.png'} alt="avatar" />
      </div>
      <h3
        className={styles.name}
        style={{
          textAlign: 'center',
          lineHeight: '1',
          font: '600 26px/1.125 "Lato", sans-serif',
        }}
      >
        {user?.name || user?.username}
      </h3>
      <p className={styles.location}>
        {/* <img src="/mockup/img/us.png" alt="us" /> */}
        <h4
          style={{
            color: 'rgba(160, 160, 160, 0.88)',
            font: '600 18px/1.125 "Lato", sans-serif',
          }}
        >
          @{user.username || ''}
        </h4>
      </p>
      {/* <p className={styles.rating}>
        <span>Rating</span>
        <strong>{user.rating}</strong>
      </p> */}
    </div>
  ) : null;
});

export default UserInfo;
