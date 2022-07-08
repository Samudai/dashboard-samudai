import React, { useEffect } from 'react';
import cn from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
import { CSSTransition } from 'react-transition-group';
import { toggleWidget } from '@/store/features/adminWidget/adminWidgetSlice';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import { adminWidgetSelector, popupSelector } from '@/store/selectors';
import { getPopupWidgets } from '@pages/Admin/helper';
import Switch from '@ui/Switch/Switch';
import './AddWidget.scss';

const AddWidget = ({ className }) => {
  const [widgets, isAddWidget] = useSelector(state => ([
    adminWidgetSelector(state).items,
    popupSelector(state).isAddWidget
  ]));
  const dispatch = useDispatch();

  const toggleWidgetActivity = (id) => {
    dispatch(toggleWidget(id));
  };

  const onClickOutside = ({ target }) => {
    let isCurrentPopup = target.closest('#addwidget-popup');
    let isOpenButton = target.closest('#addwidget-btn');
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
      <div id="addwidget-popup" className={cn('addwidget', className)}>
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
                <Switch component="div" active={widget.active}/>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </CSSTransition>
  );
};

export default AddWidget;
