import React, { useRef, useState } from 'react';
import useDelayedSearch from 'hooks/useDelayedSearch';
import usePopup from 'hooks/usePopup';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import Highlighter from 'ui/Highlighter/Highlighter';
import { JobRole } from 'utils/types/Jobs';
import styles from './styles/SelectRole.module.scss';

interface SelectRoleProps {}

const roles = Object.values(JobRole);

const SelectRole: React.FC<SelectRoleProps> = () => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<JobRole[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const select = usePopup();

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search !== '') {
      setList(roles.filter((r) => r.trim().toLowerCase().includes(search)));
    } else {
      setList([]);
    }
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
        title="Roles"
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
          {list.map((role) => (
            <Select.Item className={styles.listItem} key={role}>
              <p className={styles.name}>
                <Highlighter search={search} text={role} />
              </p>
            </Select.Item>
          ))}
        </Select.List>
      )}
    </div>
  );
};

export default SelectRole;
