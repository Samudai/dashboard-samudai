import React, { useRef, useState } from 'react';
import Select from 'react-select';
import { addPeopleStyles } from '../utils/addPeopleStyles';
import clsx from 'clsx';
import { mockup_users } from 'root/mockup/users';
import useDelayedSearch from 'hooks/useDelayedSearch';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Highlighter from 'ui/Highlighter/Highlighter';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IUser } from 'utils/types/User';
import styles from '../styles/AddPeople.module.scss';

interface AddPeopleProps {
  title: string;
  className?: string;
  users: IUser[];
  onAddUser: (user: IUser) => void;
}

const AddPeople: React.FC<AddPeopleProps> = ({ title, className, onAddUser, users }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [value, setValue] = useState('');
  const [activeSelect, setActiveSelect] = useState(false);
  const [candidats, setCandidats] = useState<IUser[]>([]);

  const searchDelay = useDelayedSearch(async (value: string) => {
    let data = mockup_users.filter((user) => {
      let val = value.toLowerCase().trim();

      if (users.some((u) => u.fullname.toLowerCase().includes(val))) {
        return false;
      }

      if (!user.fullname.toLowerCase().includes(val)) {
        return false;
      }

      return true;
    });

    setCandidats(data);
  }, 250);

  const handleChange = (value: string) => {
    setValue(value);
    searchDelay(value);
  };

  return (
    <div className={clsx(styles.root, className)}>
      <PopupSubtitle text={title} className={styles.subtitle} />
      <div className={styles.body} data-role="ap-body">
        {/* {users.length > 0 && (
          <Members
            users={users.map((u) => u.avatar)}
            className={styles.members}
            max={2}
          />
        )} */}
        <Button
          ref={buttonRef}
          color="green"
          className={styles.addBtn}
          onClick={setActiveSelect.bind(null, !activeSelect)}
          data-role="ap-button"
        >
          <PlusIcon />
          <span>Add</span>
        </Button>
        {/* Select */}
        {activeSelect && (
          <div className={styles.select}>
            <Select
              value={null}
              inputValue={value}
              onInputChange={handleChange}
              onChange={value => onAddUser(value as IUser)}
              options={candidats.map((u) => ({ ...u, value: u.fullname }))}
              classNamePrefix="rs"
              placeholder="Name..."
              styles={addPeopleStyles}
              formatOptionLabel={(user: IUser) => (
                <React.Fragment>
                  <div className={styles.selectIcon}>
                    <img src={user.avatar} alt="user" className="img-cover" />
                  </div>
                  <p className={styles.selectName}>
                    <Highlighter search={value} text={user.fullname} />
                  </p>
                </React.Fragment>
              )}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AddPeople;
