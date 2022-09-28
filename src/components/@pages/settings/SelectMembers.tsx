import { useLayoutEffect, useRef, useState } from 'react';
import { mockup_users } from 'root/mockup/users';
import useDelayedSearch from 'hooks/useDelayedSearch';
import usePopup from 'hooks/usePopup';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import Highlighter from 'ui/Highlighter/Highlighter';
import { JobRole } from 'utils/types/Jobs';
import { IUser } from 'utils/types/User';
import styles from './styles/SelectMembers.module.scss';

interface SelectMembersProps {}

const SelectMembers: React.FC<SelectMembersProps> = () => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<IUser[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const select = usePopup();

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search === '') {
      setList([]);
      return;
    }

    setList(mockup_users.filter((u) => u.fullname.toLowerCase().includes(search)));
  }, 200);

  const handleSearch = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(value);
    searchDelay(value);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (inputRef.current && !e.composedPath().includes(inputRef.current)) {
      select.close();
    }
  };

  return (
    <div className={styles.root}>
      <Input
        title="Members"
        value={search}
        onChange={handleSearch}
        className={styles.input}
        onClick={select.open}
        inputRef={inputRef}
      />
      {list.length > 0 && (
        <Select.List
          className={styles.list}
          onClickOutside={handleClickOutside}
          active={select.active}
          maxShow={3}
          closeClickItem
        >
          {list.map((user) => (
            <Select.Item className={styles.listItem} key={user.id}>
              <div className={styles.content}>
                <div className={styles.contentImg}>
                  <img src={user.avatar} alt="avatar" className="img-cover" />
                </div>
                <p className={styles.contentName}>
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

export default SelectMembers;
