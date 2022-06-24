import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWidget } from '@/store/features/widget/widgetSlice';
import { CSSTransition } from 'react-transition-group';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import cn from 'classnames';
import './AddWidget.scss';

const AddWidget = ({ className }) => {
  const mainRef = useRef();
  const dispatch = useDispatch();
  const {
    widgets: { items: widgets },
    popups: { isAddWidget },
  } = useSelector((state) => state);
  const toggleWidgetActivity = (id) => {
    dispatch(toggleWidget(id));
  };
  const onClickOutside = ({ target }) => {
    let { current } = mainRef;
    console.log(target.closest(`.addwidget`));
    if (target.closest(`.addwidget`) !== current && isAddWidget) {
      dispatch(toggleAddWidget(false));
    }
  };

  useEffect(() => {
    if (!isAddWidget) return;
    window.addEventListener('click', onClickOutside, true);
    return () => window.removeEventListener('click', onClickOutside, true);
  });

  return (
    <CSSTransition
      timeout={400}
      in={isAddWidget}
      classNames="addwidget"
      mountOnEnter
      unmountOnExit
    >
      <div className={cn('addwidget', className)} ref={mainRef}>
        <ul className="addwidget__list">
          {widgets.map((widget) => (
            <li
              className={cn('addwidget__item', { inactive: !widget.active })}
              key={widget.name}
            >
              <button
                className="addwidget__btn"
                type="button"
                onClick={() => toggleWidgetActivity(widget.id)}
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
