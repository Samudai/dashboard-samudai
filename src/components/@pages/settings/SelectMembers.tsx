import { useState } from 'react';
import Select from 'react-select';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { members } from 'root/members';
import { mockup_users } from 'root/mockup/users';
import useDelayedSearch from 'hooks/useDelayedSearch';
import Highlighter from 'ui/Highlighter/Highlighter';
import { IUser } from 'utils/types/User';
import styles from './styles/SelectMembers.module.scss';

interface SelectMembersProps {}
interface IMember {
  member_id: string;
  profile_picture: string | null;
  username: string;
}

const SelectMembers: React.FC<SelectMembersProps> = () => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<IMember[]>(members);

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search === '') {
      setList([]);
      return;
    }

    setList(members.filter((u) => u.username.toLowerCase().includes(search)));
  }, 200);

  const handleSearch = (value: string) => {
    setSearch(value);
    searchDelay(value);
  };

  return (
    <div className={styles.root}>
      <h3 className={styles.suptitle}>Members</h3>
      <Select
        classNamePrefix="rs"
        inputValue={search}
        isMulti={true}
        isSearchable
        isClearable
        onInputChange={handleSearch}
        options={list.map((item) => ({ ...item, value: item.username }))}
        placeholder=""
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
            paddingRight: 10
          }),
          multiValueRemove: (base) => ({
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "svg": {
              fill: colors.blackMain
            }
          })
        }}
        formatOptionLabel={(user: IMember) => (
          <div className={styles.content}>
            <div className={styles.contentImg}>
              <img
                src={user.profile_picture || '/mockup/img/header-avatar.png'}
                alt="avatar"
                className="img-cover"
              />
            </div>
            <p className={styles.contentName}>
              <Highlighter search={search} text={user.username} />
            </p>
          </div>
        )}
      />
    </div>
  );
};

export default SelectMembers;
