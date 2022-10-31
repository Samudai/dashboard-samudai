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
        <img
          src={user?.profile_picture || '/mockup/img/header-avatar.png'}
          alt="avatar"
        />
      </div>
      <h3 className={styles.name} style={{ textAlign: 'center', lineHeight: '1' }}>
        {user?.name || user?.username}
      </h3>
      <p className={styles.location}>
        {/* <img src="/mockup/img/us.png" alt="us" /> */}
        <h4 style={{ color: 'rgb(82, 88, 94)' }}>@{user.username || ''}</h4>
      </p>
      {/* <p className={styles.rating}>
        <span>Rating</span>
        <strong>{user.rating}</strong>
      </p> */}
    </div>
  ) : null;
});

export default UserInfo;
