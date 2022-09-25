import dayjs from 'dayjs';
import { IUser } from 'utils/types/User';
import styles from '../styles/LogHead.module.scss';

interface LogHeadProps {
  user: IUser;
  addedAt: string;
  children?: React.ReactNode;
}

const LogHead: React.FC<LogHeadProps> = ({ addedAt, user, children }) => {
  return (
    <div className={styles.root}>
      <div className={styles.avatar}>
        <img src={user.avatar} alt="avatar" className="img-cover" />
      </div>
      <div className={styles.content}>
        <p className={styles.text}>
          <strong data-role="name">{user.fullname}</strong>{" "}
          {children}
        </p>
        <p className={styles.added}>
          Added at {dayjs(addedAt).format('h:mm')}
        </p>
      </div>
    </div>
  );
};

export default LogHead;
