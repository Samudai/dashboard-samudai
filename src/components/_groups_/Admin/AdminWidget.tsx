import { WidgetData } from '@/layouts/admin/types';
import { getWidgetComponent } from '@/layouts/admin/utils';
import React from 'react';
import AdminDraggable from './AdminDraggable/AdminDraggable';

interface AdminWidgetProps {
  widget: WidgetData;
}

const AdminWidget: React.FC<AdminWidgetProps> = ({ widget }) => {
  const Widget = getWidgetComponent(widget.id);

  if (!widget.active || !Widget) return null;

  return (
    <AdminDraggable>
      <Widget />
    </AdminDraggable>
  );
};

export default AdminWidget;
