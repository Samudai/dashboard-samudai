import React, { useState } from 'react';
import { useRef } from 'react';
import { IUser } from 'root/@types/Project';
import { selectPopups, toggleClanAddMember } from 'store/features/popup/slice';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/Button/Button';
import Members from 'ui/Members/Members';
import CopyIcon from 'ui/SVG/CopyIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import Input from 'ui/Search/Input';
import styles from './AddMembers.module.scss';

interface AddMembersProps {}

const temp_candidats = [
  { id: 1, name: 'Phyllis Hall', avatar: '/mockup/img/user-1.png' },
  { id: 2, name: 'Phylp Mitchel', avatar: '/mockup/img/user-2.png' },
  { id: 3, name: 'Alena Williams', avatar: '/mockup/img/user-3.png' },
  { id: 4, name: 'Ann Brooklyn', avatar: '/mockup/img/user-4.png' },
  { id: 5, name: 'Rebecca Montseri', avatar: '/mockup/img/user-5.png' },
];

const AddMembers: React.FC<AddMembersProps> = () => {
  const { clanAddMember } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const inputRef = useRef<HTMLInputElement>(null);
  const [members, setMembers] = useState<IUser[]>([]);
  const [value, setValue] = useInput('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleClosePopup = () => {
    dispatch(toggleClanAddMember(false));
  };

  const handleAddMember = (member: IUser) => {
    setMembers([...members, member]);
  };

  const handleCopyToClipboard = () => {
    const input = inputRef.current;
    if (input) {
      input.select();
      input.setSelectionRange(0, 99999);
      navigator.clipboard.writeText(input.value);
    }
  };

  return (
    <PopupBox active={clanAddMember} className={styles.root} onClose={handleClosePopup}>
      <Popup className={styles.popup}>
        <div className={styles.head}>
          <Members
            users={temp_candidats.map((c) => c.avatar)}
            className={styles.headMembers}
            hideMore
            max={4}
          />
          <h3 className={styles.headTitle}>Add Members</h3>
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <PopupSubtitle text="Add Members" className={styles.subtitle} />
            <Button className={styles.addBtn} type="button">
              <PlusIcon />
              <span>Add</span>
            </Button>
          </div>
          {members.length > 0 && (
            <Members
              max={99}
              users={members.map((c) => c.avatar)}
              className={styles.formMembers}
            />
          )}
          <div className={styles.field}>
            <Input
              title="Copy invite link"
              value="https://www.google.com123"
              className={styles.copyInput}
              inputRef={inputRef}
              inputProps={{ onChange: () => null }}
              controls={
                <button
                  className={styles.copyBtn}
                  type="button"
                  onClick={handleCopyToClipboard}
                >
                  <CopyIcon />
                </button>
              }
            />
          </div>
          <Button color="green" className={styles.submit}>
            <span>Add</span>
          </Button>
        </form>
      </Popup>
    </PopupBox>
  );
};

export default AddMembers;
