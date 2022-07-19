import { WidgetData, WidgetTypes } from 'root/layouts/admin/types';
import { PayloadAction } from '@reduxjs/toolkit';
import { AdminLayoutSliceState } from './initialState';

const reducers = {
  setLayout(state: AdminLayoutSliceState, action: PayloadAction<WidgetData[]>) {
    state.items = action.payload;
  },
  unsetLayout(state: AdminLayoutSliceState) {
    state.items = [];
  },
  toggleWidget(state: AdminLayoutSliceState, { payload }: PayloadAction<WidgetTypes>) {
    state.items = state.items.map((widget) => {
      if (widget.id === payload) {
        widget.active = !widget.active;
      }
      return widget;
    });
  },
};

export default reducers;
