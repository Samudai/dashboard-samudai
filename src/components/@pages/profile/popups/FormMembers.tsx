import React, { useState } from 'react';
import { IUser } from 'root/@types/Project';
import useDelayedSearch from 'hooks/useDelayedSearch';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Highlighter from 'ui/Highlighter/Highlighter';
import Members from 'ui/Members/Members';
import PlusIcon from 'ui/SVG/PlusIcon';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/FormMembers.module.scss';

const temp_candidats: IUser[] = [
  { id: '1', name: 'Phyllis Hall', avatar: '/mockup/img/user-1.png' },
  { id: '2', name: 'Phylp Mitchel', avatar: '/mockup/img/user-2.png' },
  { id: '3', name: 'Alena Williams', avatar: '/mockup/img/user-3.png' },
  { id: '4', name: 'Ann Brooklyn', avatar: '/mockup/img/user-4.png' },
  { id: '5', name: 'Rebecca Montseri', avatar: '/mockup/img/user-5.png' },
];

interface FormMembersProps {
  members: IUser[];
  onToggleMember: (member: IUser) => void;
}

const FormMembers: React.FC<FormMembersProps> = ({ members, onToggleMember }) => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const [activeInput, setActiveInput] = useState<boolean>(false);
  const [candidats, setCandidats] = useState<IUser[]>([]);
  const searchDelay = useDelayedSearch<string>(searchCandidats, 200);
  const [value, setValue] = useState<string>('');

  function searchCandidats(value: string) {
    value = value.trim().toLowerCase();

    let candidats = value
      ? temp_candidats.filter((c) => c.name.toLowerCase().includes(value))
      : [];

    setCandidats(candidats);
    setActiveSelect(candidats.length > 0);
  }

  const handleToggleInput = () => {
    setActiveInput(!activeInput);
  };

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValue(value);
    searchDelay(value);
  };

  return (
    <React.Fragment>
      <div className={styles.row}>
        <PopupSubtitle text="Add Members" className={styles.subtitle} />
        <Button type="button" className={styles.addBtn} onClick={handleToggleInput}>
          <PlusIcon />
          <span>Add</span>
        </Button>
      </div>
      {members.length > 0 && (
        <Members
          max={99}
          users={members.map((c) => c.avatar)}
          className={styles.members}
        />
      )}
      {activeInput && (
        <div className={styles.field}>
          <div className={styles.fieldInner}>
            <Input
              value={value}
              className={styles.fieldInput}
              inputProps={{
                placeholder: 'Name...',
                onChange: handleChangeInput,
              }}
            />
            <Select.List
              className={styles.select}
              active={activeSelect && !!candidats.length}
              maxShow={3}
              disableSmooth
            >
              {candidats.map((candidat) => (
                <Select.Item
                  className={styles.selectItem}
                  key={candidat.id}
                  onClick={() => onToggleMember(candidat)}
                >
                  <div className={styles.selectItemImg}>
                    <img src={candidat.avatar} alt="avatar" className="img-cover" />
                  </div>
                  <p className={styles.selectItemName}>
                    <Highlighter search={value} text={candidat.name} />
                  </p>
                  <Checkbox
                    active={!!members.find((m) => m.id === candidat.id)}
                    className={styles.selectCheckbox}
                    value={candidat.id}
                  />
                </Select.Item>
              ))}
            </Select.List>
          </div>
        </div>
      )}
    </React.Fragment>
  );
};

export default FormMembers;
