import { useRef, useState } from 'react';
import clsx from 'clsx';
import { DAOType, mockup_daos } from 'root/mockup/daos';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import Select from 'ui/@form/Select/Select';
import '../styles/SidebarDao.scss';

const SidebarDao: React.FC = () => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const [activeDAO, setActiveDAO] = useState<DAOType>(mockup_daos[0]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const handleClickOut = (e: MouseEvent) => {
    if (buttonRef.current && !e.composedPath().includes(buttonRef.current)) {
      setActiveSelect(false);
    }
  };

  const handleChangeDao = (dao: DAOType) => {
    if (dao.id !== activeDAO.id) {
      setActiveDAO(dao);
      setActiveSelect(false);
    }
  };

  return (
    <div className={clsx('sidebar-dao', { active: activeSelect })}>
      <button className="sidebar-dao__btn" ref={buttonRef} onClick={handleToggleSelect}>
        <div className="sidebar-dao__btn-icon">D</div>
        <p className="sidebar-dao__btn-name">{activeDAO.name}</p>
        <div className="sidebar-dao__btn-arrow">
          <ArrowLeftIcon />
        </div>
      </button>
      <Select.List
        className="sidebar-dao__select"
        active={activeSelect}
        onClickOutside={handleClickOut}
      >
        {mockup_daos.map((dao) => (
          <Select.Item
            className={clsx('sidebar-dao__select-item', {
              active: dao.id === activeDAO.id,
            })}
            key={dao.id}
            onClick={() => handleChangeDao(dao)}
          >
            <div className="sidebar-dao__btn-icon">D</div>
            <p className="sidebar-dao__btn-name">{dao.name}</p>
          </Select.Item>
        ))}
        <Select.After className="sidebar-dao__select-after">
          <div className="sidebar-dao__select-arrow-mobile" onClick={handleToggleSelect}>
            <ArrowLeftIcon />
          </div>
        </Select.After>
      </Select.List>
    </div>
  );
};

export default SidebarDao;
