import React, { useState } from 'react';
import FormMembers from './FormMembers';
import { IUser } from 'root/@types/Project';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import CopyInput from 'ui/@form/CopyInput/CopyInput';
import Members from 'ui/Members/Members';
import { logos } from './logo';
import styles from '../styles/AddMembers.module.scss';

const AddMembers: React.FC = () => {
  const [members, setMembers] = useState<IUser[]>([]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleToggleMember = (member: IUser) => {
    if (members.find((m) => m.id === member.id)) {
      setMembers(members.filter((m) => m.id !== member.id));
    } else {
      setMembers([...members, member]);
    }
  };

  return (
    <Popup className={styles.popup}>
      <div className={styles.head}>
        <Members users={logos} className={styles.headMembers} hideMore max={4} />
        <h3 className={styles.headTitle}>Add Members</h3>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <FormMembers members={members} onToggleMember={handleToggleMember} />
        <div className={styles.copy}>
          <PopupSubtitle text="Copy invite link" className={styles.copyTitle} />
          <CopyInput link="https://www.google.com123" className={styles.copyInput} />
        </div>
        <Button color="green" className={styles.submit}>
          <span>Add</span>
        </Button>
      </form>
    </Popup>
  );
};

export default AddMembers;
