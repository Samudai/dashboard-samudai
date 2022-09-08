import clsx from 'clsx';
import { IUser } from 'types/User';
import styles from './UserInfo.module.scss';

interface UserInfoProps {
  className?: string;
  data: IUser;
}

const UserInfo: React.FC<UserInfoProps> = ({ data }) => {
  return (
    <div className={clsx(styles.root)}>
      <div className={styles.img}>
        <img src={data.avatar} alt="avatar" className='img-cover' />
      </div>
      <div className={styles.content}>
        <h4 className={styles.name}>{data.fullname}</h4>
        <p className={styles.id}>@{data.link}</p>
      </div>
    </div>
  );
}

export default UserInfo;