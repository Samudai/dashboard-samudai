import React from 'react';
import { WidgetData } from 'root/layouts/admin/types';
import { getWidgetComponent } from 'root/layouts/admin/utils';
import { AdminDraggable } from 'components/@widgets';
import { AdminDraggableExtraProps } from 'components/@widgets/AdminDraggable/types';
import { CSSTransition } from 'react-transition-group';

type AdminWidgetProps = AdminDraggableExtraProps & {
  widget: WidgetData;
};

const AdminWidget: React.FC<AdminWidgetProps> = ({
  widget,
  currentWidget,
  isDraggable,
  setDraggable,
  setCurrentWidget,
  onDrop,
}) => {
  const Widget = getWidgetComponent(widget.id);

  if (!Widget) return null;

  return (
    <CSSTransition
      in={widget.active}
      timeout={350}
      classNames="widget"
      unmountOnExit
      mountOnEnter
    >
      <AdminDraggable
        widget={widget}
        currentWidget={currentWidget}
        setCurrentWidget={setCurrentWidget}
        isDraggable={isDraggable}
        setDraggable={setDraggable}
        onDrop={onDrop}
      >
        <Widget />
      </AdminDraggable>
    </CSSTransition>
  );
};

export default AdminWidget;
