import clsx from 'clsx';
import { IUser } from 'utils/types/User';
import styles from './UserInfo.module.scss';

interface UserInfoProps {
  className?: string;
  data: IUser;
}

const UserInfo: React.FC<UserInfoProps> = ({ data, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.img} data-role="ui-img">
        <img src={data.avatar} alt="avatar" className='img-cover' />
      </div>
      <div className={styles.content}>
        <h4 className={styles.name} data-role="ui-name">{data.fullname}</h4>
        <p className={styles.id} data-role="ui-id">@{data.link}</p>
      </div>
    </div>
  );
}

export default UserInfo;