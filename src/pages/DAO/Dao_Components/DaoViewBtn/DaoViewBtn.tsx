import { useState } from 'react';
import clsx from 'clsx';
import {
  addView,
  changeActiveView,
  selectDaoViewActive,
  selectDaoViews,
} from 'store/features/dao/slice';
import { DaoView } from 'store/features/dao/types';
import { selectPopups, toggleDeleteView } from 'store/features/popup/popupSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import CloseButton from 'ui/CloseButton/CloseButton';
import Radio from 'ui/Radio/Radio';
import ArrowLeft from 'ui/SVG/ArrowLeft';
import Select from 'ui/Select/Select';
import './DaoViewBtn.scss';

const DaoViewBtn: React.FC = () => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const { id, name } = useTypedSelector(selectDaoViewActive);
  const { deleteView } = useTypedSelector(selectPopups);
  const views = useTypedSelector(selectDaoViews);
  const dispatch = useTypedDispatch();

  const onToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const onClickOut = () => {
    if(!deleteView.active) {
      setActiveSelect(false);
    }
  }

  const onCreateView = () => {
    dispatch(addView());
  };

  const onChangeView = (viewId: number) => {
    if (viewId !== id) {
      dispatch(changeActiveView(viewId));
      onToggleSelect();
    }
  };

  const onRemoveView = (view: DaoView) => {
    dispatch(
      toggleDeleteView({
        active: true,
        view,
      })
    );
  };

  return (
    <div className="page-dao-view__views">
      <button
        className={clsx('page-dao-view__btn', { active: activeSelect })}
        onClick={onToggleSelect}
      >
        <span>{name}</span>
        <div className="page-dao-view__arrow">
          <ArrowLeft />
        </div>
      </button>
      <Select
        className="page-dao-view__select"
        active={activeSelect}
        onClickOut={onClickOut}
        beforeEnd={
          <button className="page-dao-view__create-view" onClick={onCreateView}>
            Create view
          </button>
        }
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
                onClick={() => onChangeView(view.id)}
              >
                <Radio value={view.id} checked={active} />
                <span>{view.name}</span>
              </div>
              {!active && (
                <CloseButton
                  className="page-dao-view__select-remove"
                  onClick={() => onRemoveView(view)}
                />
              )}
            </Select.Item>
          );
        })}
      </Select>
    </div>
  );
};

export default DaoViewBtn;
