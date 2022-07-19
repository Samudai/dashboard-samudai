import { WidgetData } from 'root/layouts/admin/types';
import { getWidgetComponent } from 'root/layouts/admin/utils';
import React from 'react';
import AdminDraggable from './AdminDraggable/AdminDraggable';
import { AdminDraggableExtraProps } from './AdminDraggable/types';

type AdminWidgetProps = AdminDraggableExtraProps & {
  widget: WidgetData;
};

const AdminWidget: React.FC<AdminWidgetProps> = ({
  widget,
  currentWidget,
  isDraggable,
  setDraggable,
  setCurrentWidget,
  onDrop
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
