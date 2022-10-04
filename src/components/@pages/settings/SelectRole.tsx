import React, { useState } from 'react';
import Select from 'react-select';
import { FilterOptionOption } from 'react-select/dist/declarations/src/filters';
import { selectStyles } from 'root/constants/selectStyles';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { JobRole } from 'utils/types/Jobs';
import styles from './styles/SelectRole.module.scss';
import colors from 'root/constants/colors';
import Highlighter from 'ui/Highlighter/Highlighter';

const roles = Object.values(JobRole);

const SelectRole: React.FC = () => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<JobRole[]>([]);

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search !== '') {
      const v = roles.filter((r) => r.trim().toLowerCase().includes(search));
      setList(v);
    } else {
      setList([]);
    }
  }, 200);

  const handleSearch = (value: string) => {
    setSearch(value);
    searchDelay(value);
  };

  return (
    <div className={styles.root}>
      <h3 className={styles.suptitle}>Roles</h3>
      <Select
        classNamePrefix="rs"
        inputValue={search}
        onInputChange={handleSearch}
        options={list.map((value) => ({ value }))}
        styles={{
          ...selectStyles,
          input: (base, state) => ({
            ...selectStyles.input?.(base, state),
            color: colors.white
          })
        }}
        placeholder=""
        formatOptionLabel={(data: { value: string }) => (
          <div className={styles.label}>
            <Highlighter 
              search={search}
              text={data.value}
            />
          </div>
        )}
      />
    </div>
  );
};

export default SelectRole;
