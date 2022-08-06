import { useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import clsx from 'clsx';
import { getPopupLayoutWidgets } from 'root/layouts/admin/utils';
import {
  selectPopups,
  toggleAddWidget,
} from 'root/store/features/popup/popupSlice';
import {
  selectDaoViewActive,
  toggleActiveWidget,
} from 'store/features/dao/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Switch from 'ui/Switch/Switch';
import './AddWidget.scss';

interface AddWidgetProps {
  className?: string;
}

const AddWidget: React.FC<AddWidgetProps> = ({ className }) => {
  const { id, widgets } = useTypedSelector(selectDaoViewActive);
  const { isAddWidget } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const toggleWidgetActivity = (widgetId: number) => {
    dispatch(
      toggleActiveWidget({
        viewId: id,
        widgetId,
      })
    );
  };

  const onClickOutside = (event: MouseEvent) => {
    const target = event.target as Element;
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
      <div id="addwidget-popup" className={clsx('addwidget', className)}>
        <ul className="addwidget__list">
          {getPopupLayoutWidgets(widgets).map((widget) => (
            <li
              className={clsx('addwidget__item', { inactive: !widget.active })}
              key={widget.name}
            >
              <button
                className="addwidget__btn"
                type="button"
                onClick={() => toggleWidgetActivity(widget.id)}
              >
                <span>{widget.name}</span>
                <Switch component="div" active={widget.active} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </CSSTransition>
  );
};

export default AddWidget;
