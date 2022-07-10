import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@store/store';
import { AdminWidget } from './defaultLayout';

export interface AdminWidgetSliceState {
  items: AdminWidget[]
};

const initialState: AdminWidgetSliceState = {
  items: []
};

export const adminWidgetSlice = createSlice({
  name: 'adminWidgets',
  initialState,
  reducers: {
    setWidgets(state, action: PayloadAction<AdminWidget[]>) {
      state.items = action.payload;
    },
    unsetWidgets(state) {
      state.items = [];
    },
    toggleWidget(state, action: PayloadAction<number>) {
      let widgetId = action.payload;
      state.items = state.items.map((widget) => {
        if (widget.widgetId === widgetId) {
          return { ...widget, active: !widget.active };
        }
        return widget;
      });
    },
  },
});

export const selectAdminWidgets = (state: RootState) => state.adminWidget;
export const { setWidgets, toggleWidget, unsetWidgets } = adminWidgetSlice.actions;
export default adminWidgetSlice.reducer;
