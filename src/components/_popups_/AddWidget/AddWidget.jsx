import React, { useEffect } from 'react';
import cn from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
import { CSSTransition } from 'react-transition-group';
import { toggleWidget } from '@/store/features/adminWidget/adminWidgetSlice';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import { addWidgetSelector } from '@/store/selectors';
import { getPopupWidgets } from '@pages/Admin/helper';
import './AddWidget.scss';

const AddWidget = ({ className }) => {
  const dispatch = useDispatch();
  const { widgets, isAddWidget } = useSelector(addWidgetSelector);

  const toggleWidgetActivity = (id) => {
    dispatch(toggleWidget(id));
  };

  const onClickOutside = ({ target }) => {
    let isCurrentPopup = target.closest('.addwidget');
    let isOpenButton = target.closest('.p-admin__widget-btn');
    if (!isCurrentPopup && !isOpenButton && isAddWidget) {
      dispatch(toggleAddWidget(false));
    }
  };

  useEffect(() => {
    if (!isAddWidget) return;
    window.addEventListener('click', onClickOutside);
    return () => window.removeEventListener('click', onClickOutside);
  });

  return (
    <CSSTransition
      timeout={400}
      in={isAddWidget}
      classNames="addwidget"
      mountOnEnter
      unmountOnExit
    >
      <div className={cn('addwidget', className)}>
        <ul className="addwidget__list">
          {getPopupWidgets(widgets).map((widget) => (
            <li
              className={cn('addwidget__item', { inactive: !widget.active })}
              key={widget.name}
            >
              <button
                className="addwidget__btn"
                type="button"
                onClick={() => toggleWidgetActivity(widget.widgetId)}
              >
                <span>{widget.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </CSSTransition>
  );
};

export default AddWidget;
