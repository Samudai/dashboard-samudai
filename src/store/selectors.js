export const addWidgetSelector = (state) => {
  let widgets = state.adminWidget.items;
  let { isAddWidget } = state.popups;
  return { widgets, isAddWidget };
};
