import { useRef, useState } from 'react';
import clsx from 'clsx';
import { IView } from 'types/DAO';
import {
  addView,
  changeActiveView,
  selectDaoViewActive,
  selectDaoViews,
} from 'store/features/dao/slice';
import { selectPopups, toggleDeleteView } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import CloseButton from 'ui/CloseButton/CloseButton';
import Radio from 'ui/Radio/Radio';
import PlusIcon from 'ui/SVG/PlusIcon';
import Select from 'ui/Select/Select';
import './DaoViewBtn.scss';

const DaoViewBtn: React.FC = () => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const { id, name } = useTypedSelector(selectDaoViewActive);
  const { deleteView } = useTypedSelector(selectPopups);
  const views = useTypedSelector(selectDaoViews);
  const dispatch = useTypedDispatch();

  const handleCreateView = () => {
    dispatch(addView());
  };

  const handleChangeView = (viewId: number) => {
    if (viewId !== id) {
      dispatch(changeActiveView(viewId));
    }
  };

  const handleRemoveView = (view: IView) => {
    dispatch(toggleDeleteView({ active: true, view }));
  };

  const handleToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const handleCloseOutside = (e: MouseEvent) => {
    if (deleteView.active) return;
    const selectEl = selectRef.current;
    if (selectEl && !e.composedPath().includes(selectEl)) {
      setActiveSelect(false);
    }
  };

  return (
    <div
      className={clsx('page-dao-view__select', activeSelect && 'active')}
      ref={selectRef}
    >
      <Select.Button
        className="page-dao-view__select-btn"
        onClick={handleToggleSelect}
        arrow
      >
        <span>{name}</span>
      </Select.Button>
      <Select.List
        className="page-dao-view__select-list"
        active={activeSelect}
        onClickOutside={handleCloseOutside}
      >
        {views.map((view) => {
          const active = view.id === id;

          return (
            <Select.Item
              className={clsx('page-dao-view__select-item', { active })}
              key={view.id}
            >
              <div
                className="page-dao-view__select-item-content"
                onClick={() => handleChangeView(view.id)}
              >
                <Radio value={view.id} checked={active} />
                <span>{view.name}</span>
              </div>
              {!active && (
                <CloseButton
                  className="page-dao-view__select-remove"
                  onClick={() => handleRemoveView(view)}
                />
              )}
            </Select.Item>
          );
        })}
        <Select.After className="page-dao-view__after">
          <button className="page-dao-view__create-view" onClick={handleCreateView}>
            <PlusIcon />
            <span>Create</span>
          </button>
        </Select.After>
      </Select.List>
    </div>
  );
};

export default DaoViewBtn;
