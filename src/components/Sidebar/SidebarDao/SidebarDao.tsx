import { useRef, useState } from 'react';
import clsx from 'clsx';
import {
  changeActiveView,
  selectDaoViewActive,
  selectDaoViews,
} from 'store/features/dao/slice';
import { DaoView } from 'store/features/dao/types';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ArrowLeft from 'ui/SVG/ArrowLeft';
import Select from 'ui/Select/Select';
import './SidebarDao.scss';

const SidebarDao: React.FC = () => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { id, name } = useTypedSelector(selectDaoViewActive);
  const views = useTypedSelector(selectDaoViews);
  const dispatch = useTypedDispatch();

  const onToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const onClickOut = (e: MouseEvent) => {
    if(buttonRef.current && !e.composedPath().includes(buttonRef.current)) {
      setActiveSelect(false);
    }
  }

  const onChangeDao = (view: DaoView) => {
    if (view.id !== id) {
      dispatch(changeActiveView(view.id));
      onToggleSelect();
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
        <p className="sidebar-dao__btn-name">{name}</p>
        <div className="sidebar-dao__btn-arrow">
          <ArrowLeft />
        </div>
      </button>
      <Select
        className="sidebar-dao__select"
        active={activeSelect}
        onClickOut={onClickOut}
        beforeEnd={
          <div
            className="sidebar-dao__select-arrow-mobile"
            onClick={onToggleSelect}
          >
            <ArrowLeft />
          </div>
        }
      >
        {views.map((view) => (
          <Select.Item
            className={clsx('sidebar-dao__select-item', {
              active: view.id === id,
            })}
            key={view.id}
            onClick={() => onChangeDao(view)}
          >
            <div className="sidebar-dao__btn-icon">D</div>
            <p className="sidebar-dao__btn-name">{view.name}</p>
          </Select.Item>
        ))}
      </Select>
    </div>
  );
};

export default SidebarDao;
