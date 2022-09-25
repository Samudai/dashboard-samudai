import clsx from 'clsx';
import { IUser } from 'utils/types/User';
import styles from './UserInfo.module.scss';

export interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string;
}
interface UserInfoProps {
  className?: string;
  data?: IMember;
}

const UserInfo: React.FC<UserInfoProps> = ({ data, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.img} data-role="ui-img">
        <img src={data?.profile_picture} alt="avatar" className="img-cover" />
      </div>
      <div className={styles.content}>
        <h4 className={styles.name} data-role="ui-name">
          {data?.username}
        </h4>
        <p className={styles.id} data-role="ui-id">
          @{data?.member_id}
        </p>
      </div>
    </div>
  );
};

export default UserInfo;
