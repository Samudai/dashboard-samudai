import clsx from 'clsx';
import { IUser } from 'root/@types/User';
import styles from '../styles/TeamMember.module.scss';

interface TeamMemberProps {
  data: IUser;
  active: boolean;
  onClick: () => void;
}

const TeamMember: React.FC<TeamMemberProps> = ({
  active,
  data,
  onClick
}) => {
  return (
    <li className={clsx(styles.root, active && styles.rootActive)} onClick={onClick}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img src={data.avatar} alt="avatar" className='img-cover' />
        </div>
        <div className={styles.content}>
          <h4 className={styles.name}>{data.fullname}</h4>
          <p className={styles.prof}>{data.profession}</p>
        </div>
      </div>
      <div className={styles.right}>
        <h4 className={styles.task}>12</h4>
        <h4 className={styles.subtitle}>Tasks</h4>
      </div>
    </li>
  );
}

export default TeamMember;