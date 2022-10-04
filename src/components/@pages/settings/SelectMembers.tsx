import { useState } from 'react';
import Select from 'react-select';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { mockup_users } from 'root/mockup/users';
import useDelayedSearch from 'hooks/useDelayedSearch';
import Highlighter from 'ui/Highlighter/Highlighter';
import { IUser } from 'utils/types/User';
import styles from './styles/SelectMembers.module.scss';

interface SelectMembersProps {}

const SelectMembers: React.FC<SelectMembersProps> = () => {
  const [search, setSearch] = useState('');
  const [list, setList] = useState<IUser[]>([]);

  const searchDelay = useDelayedSearch((value: string) => {
    const search = value.toLowerCase().trim();
    if (search === '') {
      setList([]);
      return;
    }

    setList(mockup_users.filter((u) => u.fullname.toLowerCase().includes(search)));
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
        onInputChange={handleSearch}
        options={list.map((item) => ({ ...item, value: item.fullname }))}
        placeholder=""
        styles={{
          ...selectStyles,
          input: (base, state) => ({
            ...selectStyles.input?.(base, state),
            color: colors.white,
          }),
        }}
        formatOptionLabel={(user: IUser) => (
          <div className={styles.content}>
            <div className={styles.contentImg}>
              <img src={user.avatar} alt="avatar" className="img-cover" />
            </div>
            <p className={styles.contentName}>
              <Highlighter search={search} text={user.fullname} />
            </p>
          </div>
        )}
      />
    </div>
  );
};

export default SelectMembers;
