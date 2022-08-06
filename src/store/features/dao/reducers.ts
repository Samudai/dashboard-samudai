import { PayloadAction } from '@reduxjs/toolkit';
import layout from 'root/layouts/admin/layout';
import { WidgetData } from 'root/layouts/admin/types';
import { DaoSliceState } from './state';
import {
  ChangeLayoutViewType,
  DaoView,
  ToggleActiveWidgetType,
  UpdateLayoutViewType,
} from './types';

const reducers = {
  addView: (state: DaoSliceState) => {
    const maxViewId =
      state.views.reduce((acc, view) => (acc > view.id ? acc : view.id), 0) ||
      0;
    const newId = maxViewId + 1;
    state.views.push({
      id: newId,
      is_private: false,
      name: `View ${newId}`,
      widgets: layout,
    });
  },
  removeView: (state: DaoSliceState, { payload }: PayloadAction<number>) => {
    state.views = state.views.filter((view) => view.id !== payload);
  },
  changeActiveView: (
    state: DaoSliceState,
    { payload }: PayloadAction<number>
  ) => {
    state.activeViewId = payload;
  },
  // New
  toggleActiveView: (
    state: DaoSliceState,
    { payload }: PayloadAction<number>
  ) => {
    state.activeViewId = payload;
  },
  togglePrivateView: (
    state: DaoSliceState,
    { payload }: PayloadAction<number>
  ) => {
    state.views = state.views.map((view) => {
      if (view.id === payload) {
        view.is_private = !view.is_private;
      }
      return view;
    });
  },
  toggleActiveWidget: (
    state: DaoSliceState,
    { payload }: PayloadAction<ToggleActiveWidgetType>
  ) => {
    const view = state.views.find((view) => view.id === payload.viewId);
    if (view) {
      view.widgets = view.widgets.map((widget) => {
        if (widget.id === payload.widgetId) {
          widget.active = !widget.active;
        }
        return widget;
      });
    }
  },
  updateLayoutView: (
    state: DaoSliceState,
    { payload }: PayloadAction<UpdateLayoutViewType>
  ) => {
    state.views = state.views.map((view) => ({
      ...view,
      widgets: view.id === payload.viewId ? payload.widgets : view.widgets,
    }));
  },
};

export default reducers;
