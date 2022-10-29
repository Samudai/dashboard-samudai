import { TeamMember as TeamMemberData } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { IUser } from 'utils/types/User';
import styles from '../styles/TeamMember.module.scss';

interface TeamMemberProps {
  data: TeamMemberData;
  active: boolean;
  onClick: () => void;
}

const TeamMember: React.FC<TeamMemberProps> = ({ active, data, onClick }) => {
  console.log('TeamMemberData', data);
  return (
    <li className={clsx(styles.root, active && styles.rootActive)} onClick={onClick}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img
            src={data.profile_picture || '/mockup/img/header-avatar.png'}
            alt="avatar"
            className="img-cover"
          />
        </div>
        <div className={styles.content}>
          <h4 className={styles.name}>{data.username}</h4>
          <p className={styles.prof}>{data.member_id}</p>
        </div>
      </div>
      <div className={styles.right}>
        <h4 className={styles.task}>{data.task_count}</h4>
        <h4 className={styles.subtitle}>Tasks</h4>
      </div>
    </li>
  );
};

export default TeamMember;
