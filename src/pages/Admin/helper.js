import { getLayout, getWidget } from '@/widgets';

export const getPopupWidgets = (widgets) => {
  return widgets
    .filter((widget) => widget.orderInPopup !== null)
    .map((widget) => {
      let name = getWidget('admin', widget.widgetId).name;
      return { ...widget, name };
    })
    .sort((w1, w2) => w1.orderInPopup - w2.orderInPopup);
};

export const getLayoutWidgets = (items, layoutId) => {
  return getLayout(items, layoutId)
    .map((userWidget) => {
      let widget = getWidget("admin", userWidget.widgetId);
      return {...userWidget, ...widget}; 
    });
};