import { IClanInfoUser } from 'root/@types/Clan';
import { toggleClanAddMember } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import Button from 'ui/Button/Button';
import Members from 'ui/Members/Members';
import PlusIcon from 'ui/SVG/PlusIcon';
import styles from '../styles/Widgets.module.scss';

interface ClanMembersProps {
  admin: IClanInfoUser;
  members: IClanInfoUser[];
}

const ClanMembers: React.FC<ClanMembersProps> = ({ admin, members }) => {
  const dispatch = useTypedDispatch();

  const handleOpenPopup = () => {
    dispatch(toggleClanAddMember(true));
  };

  return (
    <div className={styles.widget}>
      <header className={styles.header}>
        <h3 className={styles.title}>Team Members</h3>
      </header>
      <div className={styles.membersAdmin}>
        <div className={styles.membersAdminImg}>
          <img src={admin.avatar} alt="logo" className="img-cover" />
        </div>
        <div className={styles.membersAdminText}>Clan Admin</div>
      </div>
      <div className={styles.membersRow}>
        <Members
          className={styles.membersList}
          users={members.map((m) => m.avatar)}
          max={7}
          hideMore
        />
        <Button className={styles.membersAdd} onClick={handleOpenPopup}>
          <PlusIcon />
          <span>Add</span>
        </Button>
      </div>
    </div>
  );
};

export default ClanMembers;
