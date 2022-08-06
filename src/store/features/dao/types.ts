import { WidgetData } from 'root/layouts/admin/types';

export interface DaoView {
  id: number;
  name: string;
  is_private: boolean;
  widgets: WidgetData[];
}

export type ChangeLayoutViewType = {
  id: number;
  widgets: WidgetData[];
}

export type ToggleActiveWidgetType = {
  viewId: number;
  widgetId: number;
}

export type UpdateLayoutViewType = {
  viewId: number;
  widgets: WidgetData[]
}