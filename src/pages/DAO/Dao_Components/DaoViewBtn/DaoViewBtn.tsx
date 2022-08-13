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
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import SelectBody from 'ui/SelectBody/SelectBody';
import './DaoViewBtn.scss';

const DaoViewBtn: React.FC = () => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { id, name } = useTypedSelector(selectDaoViewActive);
  const { deleteView } = useTypedSelector(selectPopups);
  const views = useTypedSelector(selectDaoViews);
  const dispatch = useTypedDispatch();

  const onToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const onClickOut = (e: MouseEvent) => {
    if (deleteView.active) return;
    if (buttonRef.current && e.composedPath().includes(buttonRef.current)) return;
    setActiveSelect(false);
  };

  const onCreateView = () => {
    dispatch(addView());
  };

  const onChangeView = (viewId: number) => {
    if (viewId !== id) {
      dispatch(changeActiveView(viewId));
      onToggleSelect();
    }
  };

  const onRemoveView = (view: IView) => {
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
        ref={buttonRef}
        className={clsx('page-dao-view__btn', { active: activeSelect })}
        onClick={onToggleSelect}
      >
        <span>{name}</span>
        <div className="page-dao-view__arrow">
          <ArrowLeftIcon />
        </div>
      </button>
      <SelectBody
        className="page-dao-view__select"
        active={activeSelect}
        onClickOut={onClickOut}
        beforeEnd={
          <button className="page-dao-view__create-view" onClick={onCreateView}>
            <PlusIcon />
            <span>Create</span>
          </button>
        }
      >
        {views.map((view) => {
          const active = view.id === id;
          return (
            <SelectBody.Item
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
            </SelectBody.Item>
          );
        })}
      </SelectBody>
    </div>
  );
};

export default DaoViewBtn;
