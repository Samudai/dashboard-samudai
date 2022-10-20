import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Select from 'react-select';
import { FilterOptionOption } from 'react-select/dist/declarations/src/filters';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { selectActiveDao } from 'store/features/common/slice';
import { roles } from 'store/services/Settings/model';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { useTypedSelector } from 'hooks/useStore';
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
  const [defaultOptions, setDefaultOptions] = useState<any>([]);
  const [load, setLoad] = useState(false);
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);

  console.log(formData);
  useEffect(() => {
    const defaultOptions: any[] = [];
    roles?.forEach((val) => {
      if (formData[id].roles.includes(val.role_id)) {
        defaultOptions.push({
          label: val.role_id,
          value: val.name,
        });
      }
    });
    setDefaultOptions(defaultOptions);
    setLoad(true);
  }, [formData, id, list, daoid, activeDao]);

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
        roles: Array.isArray(e) ? e.map((x) => x.label) : [],
        members: formData[id].members,
      },
    }));
  };

  // const defaultOptions = formData[id].roles.map((r) =>
  //   list.find((val) => val.role_id === r)
  // );
  // console.log('list', list);
  // console.log('formData[id].roles', formData[id].roles);
  console.log('defaultOptions', defaultOptions);

  return (
    <div className={styles.root}>
      <h3 className={styles.suptitle}>Roles</h3>
      {load && (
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
              value: value.name,
              label: value.role_id,
            };
          })}
          styles={{
            ...selectStyles,
            input: (base, state) => ({
              ...selectStyles.input?.(base, state),
              color: colors.white,
            }),
            multiValue: (base) => ({
              ...base,
              alignItems: 'center',
              background: colors.black,
              borderRadius: 15,
              paddingRight: 10,
            }),
            multiValueRemove: (base) => ({
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              svg: {
                fill: colors.blackMain,
              },
            }),
          }}
          placeholder="select roles"
          formatOptionLabel={(data: { value: string }) => (
            <div className={styles.label}>
              <Highlighter search={search} text={data?.value} />
            </div>
          )}
        />
      )}
    </div>
  );
};

export default SelectRole;
