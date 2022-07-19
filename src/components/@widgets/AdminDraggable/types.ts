import { WidgetData } from 'root/layouts/admin/types';

export enum DragClasses {
  over = 'over',
  main = 'admin-draggable',
  block = 'block'
}

export interface AdminDraggableDefaultProps {
  children: React.ReactNode;
  widget: WidgetData;
}

export interface AdminDraggableExtraProps {
  isDraggable: boolean;
  currentWidget: WidgetData | null;
  setDraggable: (arg: React.SetStateAction<boolean>) => void;
  setCurrentWidget: (arg: React.SetStateAction<WidgetData | null>) => void;
  onDrop: (w1: WidgetData, w2: WidgetData) => void;
}

export type AdminDraggableProps = AdminDraggableDefaultProps & AdminDraggableExtraProps
