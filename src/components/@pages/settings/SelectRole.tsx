import React, { useState } from 'react';
import Select from 'react-select';
import { FilterOptionOption } from 'react-select/dist/declarations/src/filters';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { roles } from 'store/services/Settings/model';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { FormDataType } from 'pages/settings/access-managment';
import Highlighter from 'ui/Highlighter/Highlighter';
import { JobRole } from 'utils/types/Jobs';
import styles from './styles/SelectRole.module.scss';

// const roles = Object.values(JobRole);

interface SelectRoleProps {
  roles: roles[];
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
  id: 'dao' | 'project' | 'task' | 'view';
  formData: FormDataType;
}

const SelectRole: React.FC<SelectRoleProps> = ({ roles, setFormData, id, formData }) => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<roles[]>(roles);

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search !== '') {
      const v = roles.filter((r) => r.name.trim().toLowerCase().includes(search));
      setList(v);
    } else {
      setList(roles);
    }
  }, 0);

  const handleSearch = (value: string) => {
    setSearch(value);
    searchDelay(value);
  };
  const handleChange = (e: any) => {
    setFormData((prev) => ({
      ...prev,
      [id]: {
        roles: Array.isArray(e) ? e.map((x) => x.value) : [],
        members: [],
      },
    }));
  };

  // const defaultOptions = formData[id].roles.map((r) =>
  //   list.find((val) => val.role_id === r)
  // );

  const defaultOptions = list.map((val) => {
    if (formData[id].roles.includes(val.role_id)) {
      return {
        label: val.name,
        value: val.role_id,
      };
    }
  });

  return (
    <div className={styles.root}>
      <h3 className={styles.suptitle}>Roles</h3>
      <Select
        defaultValue={defaultOptions}
        classNamePrefix="rs"
        inputValue={search}
        isClearable={true}
        isMulti={true}
        onInputChange={handleSearch}
        onChange={handleChange}
        options={list.map((value) => {
          return {
            value: value.role_id,
            label: value.name,
          };
        })}
        styles={{
          ...selectStyles,
          input: (base, state) => ({
            ...selectStyles.input?.(base, state),
            color: colors.white,
          }),
        }}
        placeholder="select roles"
        // formatOptionLabel={(data: { value: string }) => (
        //   <div className={styles.label}>
        //     <Highlighter search={search} text={data?.value} />
        //   </div>
        // )}
      />
    </div>
  );
};

export default SelectRole;
