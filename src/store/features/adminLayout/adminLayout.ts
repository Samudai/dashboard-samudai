import { WidgetData } from '@/layouts/admin/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@store/store';

export interface AdminLayoutSliceState {
  items: WidgetData[]
};

const initialState: AdminLayoutSliceState = {
  items: []
};

export const adminLayoutSlice = createSlice({
  name: 'adminWidgets',
  initialState,
  reducers: {
    setLayout(state, action: PayloadAction<WidgetData[]>) {
      state.items = action.payload;
    },
    unsetLayout(state) {
      state.items = [];
    },
    // toggleWidget(state, action: PayloadAction<number>) {
    //   let widgetId = action.payload;
    //   state.items = state.items.map((widget) => {
    //     if (widget.widgetId === widgetId) {
    //       return { ...widget, active: !widget.active };
    //     }
    //     return widget;
    //   });
    // },
  },
});

export const selectAdminWidgets = (state: RootState) => state.adminLayout;
export const { setLayout, unsetLayout } = adminLayoutSlice.actions;
export default adminLayoutSlice.reducer;
