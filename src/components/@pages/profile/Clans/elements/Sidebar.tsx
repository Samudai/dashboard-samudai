import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { IClanInfo } from 'root/@types/Clan';
import useInput from 'hooks/useInput';
import Magnifier from 'ui/SVG/Magnifier';
import Search from 'ui/Search/Input';
import styles from '../styles/Sidebar.module.scss';

interface SidebarProps {
  clan: IClanInfo;
  data: IClanInfo[];
  onSelectClan: (clan: IClanInfo) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ clan, data, onSelectClan }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [isOverflow, setOverflow] = useState<boolean>(false);
  const [value, setValue] = useInput('');

  useEffect(() => {
    let list = listRef.current;
    if (list) {
      setOverflow(list.scrollHeight > list.offsetHeight);
    }
  });

  const filteredClans = value.trim()
    ? data.filter((cl) => {
        if (cl === clan || cl.name.toLowerCase().includes(value.trim().toLowerCase()))
          return true;

        return false;
      })
    : data;

  return (
    <div className={styles.root}>
      <div className={styles.sidebar}>
        <h4 className={styles.title}>Clans</h4>
        <Search
          icon={<Magnifier className={styles.searchIcon} />}
          className={styles.search}
          value={value}
          inputProps={{ onChange: setValue, placeholder: 'Search clans' }}
        />
        <ul
          ref={listRef}
          className={clsx(styles.list, isOverflow && styles.listPd, 'orange-scrollbar')}
        >
          {filteredClans.map((cl) => (
            <li
              className={clsx(styles.item, cl === clan && styles.itemActive)}
              key={cl.id}
              onClick={() => onSelectClan(cl)}
            >
              <div className={styles.itemLeft}>
                <div className={styles.itemAImg}>
                  <img src={cl.logo} alt="logo" className="img-cover" />
                </div>
                <p className={styles.itemName}>{cl.name}</p>
              </div>
              <div className={styles.itemRight}>
                <p className={styles.itemMessages}>99+</p>
                <p className={styles.itemTime}>23:31</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
