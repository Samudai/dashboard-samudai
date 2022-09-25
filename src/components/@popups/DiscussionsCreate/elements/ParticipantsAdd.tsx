import React, { useState } from 'react';
import { IUser } from 'utils/types/User';
import { mockup_users } from 'root/mockup/users';
import useDelayedSearch from 'hooks/useDelayedSearch';
import usePopup from 'hooks/usePopup';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import Highlighter from 'ui/Highlighter/Highlighter';
import styles from '../styles/ParticipantsAdd.module.scss';

interface ParticipantsAddProps {
  participants: IUser[];
  toggleParticipants: (user: IUser) => void;
}

const ParticipantsAdd: React.FC<ParticipantsAddProps> = ({
  participants,
  toggleParticipants,
}) => {
  const [search, setSearch] = useState('');
  const select = usePopup();
  const [candidats, setCandidats] = useState<IUser[]>([]);

  const delayedSearch = useDelayedSearch((search: string) => {
    let value = search.trim().toLowerCase();
    let candidats = mockup_users.filter((u) => u.fullname.toLowerCase().includes(value));
    setCandidats(candidats);
  }, 200);

  const handleChange = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(value);
    delayedSearch(value);
  };

  return (
    <div className={styles.root}>
      <Input
        placeholder="Search"
        className={styles.search}
        value={search}
        onChange={handleChange}
        onClick={select.open}
      />
      {candidats.length > 0 && (
        <Select.List
          active={select.active}
          className={styles.select}
          onClickOutside={select.close}
          maxShow={3}
        >
          {candidats.map((user) => (
            <Select.Item
              className={styles.selectItem}
              onClick={toggleParticipants.bind(null, user)}
              data-active={participants.some(p => p.id === user.id)}
            >
              <div className={styles.selectContent}>
                <div className={styles.selectImg}>
                  <img src={user.avatar} alt="avatar" className="img-cover" />
                </div>
                <p className={styles.selectName}>
                  <Highlighter search={search} text={user.fullname} />
                </p>
              </div>
            </Select.Item>
          ))}
        </Select.List>
      )}
    </div>
  );
};

export default ParticipantsAdd;
