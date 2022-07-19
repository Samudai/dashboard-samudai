import React from 'react';
import { WidgetData } from 'root/layouts/admin/types';
import { getWidgetComponent } from 'root/layouts/admin/utils';
import { AdminDraggable } from 'components/@widgets';
import { AdminDraggableExtraProps } from 'components/@widgets/AdminDraggable/types';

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

  if (!widget.active || !Widget) return null;

  return (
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
  );
};

export default AdminWidget;
