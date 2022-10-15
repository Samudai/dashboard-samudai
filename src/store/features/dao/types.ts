import { IWidget } from 'utils/types/DAO';

export type ChangeLayoutViewType = {
  id: number;
  widgets: IWidget[];
}

export type ToggleActiveWidgetType = {
  viewId: number;
  widgetId: number;
}

export type UpdateLayoutViewType = {
  viewId: number;
  widgets: IWidget[]
}
