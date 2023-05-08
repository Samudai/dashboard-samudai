import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Select from 'react-select';
import { selectRoleStyles } from './utils/select-role.styles';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { members } from 'root/members';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazySearchMemberByDaoQuery } from 'store/services/Search/Search';
import { roles } from 'store/services/Settings/model';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { useTypedSelector } from 'hooks/useStore';
import { FormDataType } from 'pages/settings/dao/access-managment';
import Highlighter from 'ui/Highlighter/Highlighter';
import { IUser } from 'utils/types/User';
import styles from './styles/SelectMembers.module.scss';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';

interface SelectMembersProps {
  roles: roles[];
  setFormData: React.Dispatch<React.SetStateAction<FormDataType>>;
  id: 'dao' | 'project' | 'task' | 'view';
  formData: FormDataType;
}
// interface IMember {
//   member_id: string;
//   profile_picture: string | null;
//   username: string;
// }

const SelectMembers: React.FC<SelectMembersProps> = ({
  roles,
  setFormData,
  id,
  formData,
}) => {
  const [defaultOptions, setDefaultOptions] = useState<IMember[]>([]);
  const { daoid } = useParams();

  useEffect(() => {
    // const accessArray: any[] = [];
    // console.log(formData);
    // roles?.forEach((val) => {
    //   if (formData[id].roles.includes(val.role_id)) {
    //     accessArray.push({
    //       label: val.role_id,
    //       value: val.name,
    //     });
    //   }
    // });
    console.log('defaultOptions', formData[id]['members']);
    setDefaultOptions(formData[id]['members']);
    console.log({ defaultOptions });
  }, [defaultOptions, formData, id, daoid]);

  const [search, setSearch] = useState('');
  const activeDAO = useTypedSelector(selectActiveDao);
  const [list, setList] = useState<IMember[]>([] as IMember[]);
  const [searchDaoMember] = useLazySearchMemberByDaoQuery();
  const searchDelay = useDelayedSearch(async (value: string) => {
    const value1 = search.toLowerCase().trim();
    if (value !== '') {
      const res = await searchDaoMember({ daoId: activeDAO, value: value1 }).unwrap();
      setList(res?.data || ([] as IMember[]));
    } else {
      setList([] as IMember[]);
    }
  }, 200);

  const handleSearch = (value: string) => {
    setSearch(value);
    searchDelay(value);
  };

  const handleChange = (e: any) => {
    console.log(id, e, Array.isArray(e) ? e.map((x) => x) : []);
    setFormData((prev) => ({
      ...prev,
      [id]: {
        roles: formData[id].roles,
        members: Array.isArray(e) ? e.map((x) => x) : [],
      },
    }));
  };

  return (
    <div className={styles.root}>
      <h3 className={styles.suptitle}>Members</h3>
      <Select
        value={defaultOptions}
        defaultValue={defaultOptions}
        classNamePrefix="rs"
        inputValue={search}
        isMulti={true}
        isSearchable
        isClearable
        onChange={handleChange}
        onInputChange={handleSearch}
        options={list.map((item) => ({
          ...item,
          value: item.member_id,
          label: item.username,
        }))}
        placeholder=""
        styles={selectRoleStyles}
        formatOptionLabel={(user: IMember) => (
          <div className={styles.content}>
            <div className={styles.contentImg} data-select-avatar>
              <img
                src={user.profile_picture || '/img/icons/user-4.png'}
                alt="avatar"
                className="img-cover"
              />
            </div>
            <p className={styles.contentName} data-select-name>
              <Highlighter search={search} text={user.username} />
            </p>
          </div>
        )}
      />
    </div>
  );
};

export default SelectMembers;
