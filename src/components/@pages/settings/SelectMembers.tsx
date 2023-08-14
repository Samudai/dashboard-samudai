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
  id: 'dao' | 'project' | 'job' | 'payment' | 'task' | 'view';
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
  const [search, setSearch] = useState('');
  const activeDAO = useTypedSelector(selectActiveDao);
  const [members, setMembers] = useState<IMember[]>([] as IMember[]);
  const [list, setList] = useState<IMember[]>([] as IMember[]);
  const [searchDaoMember] = useLazySearchMemberByDaoQuery();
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
    setDefaultOptions([...formData[id].members]);
  }, [formData, id, list, daoid, activeDAO]);

  const searchDelay = useDelayedSearch(async (value: string) => {
    const search = value.toLowerCase().trim();
    if (search !== '') {
        const v = members.filter((m) => {
            return m.username.trim().toLowerCase().includes(search) || (m?.name && m.name.trim().toLowerCase().includes(search))
        });
        setList(v);
    } else {
        setList(members);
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
        roles: formData[id].roles,
        members: Array.isArray(e) ? e.map((x) => x) : [],
      },
    }));
  };

  useEffect(() => {
    const fn = async () => {
        const res = await searchDaoMember({ daoId: activeDAO, value: '' }).unwrap();
        setMembers(res.data || [])
        setList(res.data || [])
    }
    if (activeDAO) {
        fn();
    }
  }, [activeDAO])

  return (
    <div className={styles.root}>
        <h3 className={styles.suptitle}>Members</h3>
        <Select
            defaultValue={defaultOptions}
            value={formData[id].members}
            classNamePrefix="rs"
            className={styles.selectRole}
            inputValue={search}
            isClearable={true}
            isMulti={true}
            onInputChange={handleSearch}
            onChange={handleChange}
            options={list.map((item) => ({
                ...item,
                value: item.member_id,
                label: item.username,
            }))}
            styles={selectRoleStyles}
            placeholder="select members"
            formatOptionLabel={(user: IMember) => (
                <div className={styles.content} key={user.member_id}>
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
