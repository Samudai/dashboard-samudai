import adminWidgets, { adminWidgetTypes } from './admin';

const widgets = {
  admin: adminWidgets,
};
const getWidget = (widgetType, widgetId) => {
  let currentWidgets = widgets[widgetType];

  if (!widgetId) {
    return currentWidgets;
  }
  return currentWidgets.find((widget) => widgetId === widget.id) || null;
};
const getLayout = (arr, layoutName) => {
  return arr
    .filter((widget) => (widget.layout = layoutName))
    .sort((w1, w2) => w1.order - w2.order);
};

export { getWidget, getLayout, adminWidgetTypes };
