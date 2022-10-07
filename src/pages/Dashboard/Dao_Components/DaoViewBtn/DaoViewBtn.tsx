import { useRef, useState } from 'react';
import clsx from 'clsx';
import {
  addView,
  changeActiveView,
  selectDaoViewActive,
  selectDaoViews,
} from 'store/features/dao/slice';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import DeleteView from 'components/@popups/DeleteView/DeleteView';
import CloseButton from 'ui/@buttons/Close/Close';
import Radio from 'ui/@form/Radio/Radio';
import Select from 'ui/@form/Select/Select';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IView } from 'utils/types/DAO';
import './DaoViewBtn.scss';

const DaoViewBtn: React.FC = () => {
  const deleteView = usePopup();
  const [removeView, setRemoveView] = useState<IView | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const { id, name } = useTypedSelector(selectDaoViewActive);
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
    setRemoveView(view);
    deleteView.open();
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
      {/* <DeleteView
        view={removeView}
        active={deleteView.active}
        onClose={deleteView.close}
      /> */}
    </div>
  );
};

export default DaoViewBtn;
