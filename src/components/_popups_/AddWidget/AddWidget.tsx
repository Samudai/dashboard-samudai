import { useEffect } from 'react';
import clsx from 'clsx';
import { CSSTransition } from 'react-transition-group';
import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import {
  selectAdminWidgets,
  toggleWidget,
} from '@/store/features/adminWidget/adminWidgetSlice';
import { selectPopups, toggleAddWidget } from '@/store/features/popup/popupSlice';
import { getPopupWidgets } from '@pages/Admin/helper';
import Switch from '@ui/Switch/Switch';
import './AddWidget.scss';

interface AddWidgetProps {
  className?: string;
}

const AddWidget: React.FC<AddWidgetProps> = ({ className }) => {
  const { items: widgets } = useTypedSelector(selectAdminWidgets);
  const { isAddWidget } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const toggleWidgetActivity = (id: number) => {
    dispatch(toggleWidget(id));
  };

  const onClickOutside = (event: MouseEvent) => {
    const target = event.target as Element;
    let isCurrentPopup = target.closest('#addwidget-popup');
    let isOpenButton = target.closest('#addwidget-btn');
    if (!isCurrentPopup && !isOpenButton && isAddWidget) {
      dispatch(toggleAddWidget());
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
          {getPopupWidgets(widgets).map((widget) => (
            <li
              className={clsx('addwidget__item', { inactive: !widget.active })}
              key={widget.name}
            >
              <button
                className="addwidget__btn"
                type="button"
                onClick={() => toggleWidgetActivity(widget.widgetId)}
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
