import useInput from 'hooks/useInput';
import { IUser } from 'utils/types/User';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import styles from '../styles/TeamSidebar.module.scss';
import TeamMember from './TeamMember';

interface TeamSidebarProps {
  active: IUser;
  changeActiveUser: (u: IUser) => void;
  users: IUser[]
}

const TeamSidebar: React.FC<TeamSidebarProps> = ({
  active,
  changeActiveUser,
  users
}) => {
  const [search, setSearch] = useInput('');
  
  return (
    <div className={styles.root} data-role="sidebar">
      <header className={styles.head}>
        <h3 className={styles.headTitle}>Team Members</h3>
        <button className={styles.headFilter}>
          <SettingsIcon />
        </button>
      </header>
      <Input 
        placeholder='Search Job'
        value={search}
        onChange={setSearch}
        className={styles.input}
        icon={
          <Magnifier className={styles.inputMagnifier} />
        }
      />
      <ul className={styles.userList}>
        {users.map(u => (
          <TeamMember 
            active={u.id === active.id}
            onClick={() => changeActiveUser(u)}
            data={u} 
            key={u.id} 
          />
        ))}
      </ul>
    </div>
  );
};

export default TeamSidebar;
