import { createSlice } from '@reduxjs/toolkit';

export const adminWidgetSlice = createSlice({
  name: 'adminWidgets',
  initialState: {
    items: [],
  },
  reducers: {
    setWidgets(state, action) {
      state.items = action.payload;
    },
    unsetWidgets(state) {
      state.items = [];
    },
    toggleWidget(state, action) {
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

export const { setWidgets, toggleWidget, unsetWidgets, reorderWidgets } = adminWidgetSlice.actions;
export default adminWidgetSlice.reducer;
