import clsx from 'clsx';
import Rating from 'ui/Rating/Rating';
import styles from './UserInfo.module.scss';

export interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string | null;
}
interface UserInfoProps {
  className?: string;
  data?: IMember;
  rating?: number;
}

const UserInfo: React.FC<UserInfoProps> = ({ data, rating, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.img} data-role="ui-img">
        <img
          src={data?.profile_picture || '/mockup/img/user-2.png'}
          alt="avatar"
          className="img-cover"
        />
      </div>¯
      <div className={styles.content}>
        <h4 className={styles.name} data-role="ui-name" style={{marginBottom:'10px'}}>
          {data?.username}
        </h4>
        <Rating rate={rating || 0} className={styles.rating} />
      </div>
    </div>
  );
};

export default UserInfo;
