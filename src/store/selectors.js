export const addWidgetSelector = (state) => {
  let widgets = state.widgets.items;
  let { isAddWidget } = state.popups;
  return { widgets, isAddWidget };
};
