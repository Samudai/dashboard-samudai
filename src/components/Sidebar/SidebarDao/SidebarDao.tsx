import { useRef, useState } from 'react';
import clsx from 'clsx';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import SelectBody from 'ui/SelectBody/SelectBody';
import data, { DAOType } from './data';
import './SidebarDao.scss';


const SidebarDao: React.FC = () => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [activeDAO, setActiveDAO] = useState<DAOType>(data[0]);

  const onToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const onClickOut = (e: MouseEvent) => {
    if(buttonRef.current && !e.composedPath().includes(buttonRef.current)) {
      setActiveSelect(false);
    }
  }

  const onChangeDao = (dao: DAOType) => {
    if (dao.id !== activeDAO.id) {
      setActiveDAO(dao);
      setActiveSelect(false);
    }
  };

  return (
    <div className={clsx('sidebar-dao', { active: activeSelect })}>
      <button
        className="sidebar-dao__btn"
        ref={buttonRef}
        onClick={onToggleSelect}
      >
        <div className="sidebar-dao__btn-icon">D</div>
        <p className="sidebar-dao__btn-name">{activeDAO.name}</p>
        <div className="sidebar-dao__btn-arrow">
          <ArrowLeftIcon />
        </div>
      </button>
      <SelectBody
        className="sidebar-dao__select"
        active={activeSelect}
        onClickOut={onClickOut}
        beforeEnd={
          <div
            className="sidebar-dao__select-arrow-mobile"
            onClick={onToggleSelect}
          >
            <ArrowLeftIcon />
          </div>
        }
      >
        {data.map((dao) => (
          <SelectBody.Item
            className={clsx('sidebar-dao__select-item', {
              active: dao.id === activeDAO.id,
            })}
            key={dao.id}
            onClick={() => onChangeDao(dao)}
          >
            <div className="sidebar-dao__btn-icon">D</div>
            <p className="sidebar-dao__btn-name">{dao.name}</p>
          </SelectBody.Item>
        ))}
      </SelectBody>
    </div>
  );
};

export default SidebarDao;
