import clsx from 'clsx';
import { useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import {
  selectAdminWidgets,
  toggleWidget,
} from 'store/features/adminLayout/adminLayout';
import { selectPopups, toggleAddWidget } from 'root/store/features/popup/popupSlice';
import { getPopupLayoutWidgets } from 'root/layouts/admin/utils';
import Switch from 'ui/Switch/Switch';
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
