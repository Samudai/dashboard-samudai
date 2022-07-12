import { AdminWidget } from '@store/features/adminWidget/defaultLayout';
import { getWidget } from '@/widgets';

export const getPopupWidgets = (widgets: AdminWidget[]) => {
  const result: AdminWidget[] = [];
  
  for(let widget of widgets) {
    if(!widget.orderInPopup) continue;
    let {name} = getWidget('name', widget.widgetId);

  }
  return widgets
    .filter((widget) => widget.orderInPopup !== null)
    .map((widget) => {
      let name = getWidget('admin', widget.widgetId).name;
      return { ...widget, name };
    })
    .sort((w1, w2) => w1.orderInPopup - w2.orderInPopup);
};

export const getLayouts = (items) => {
  let itemsWithWidget = items.map((item) => {
    let widget = getWidget('admin', item.widgetId);
    return { ...item, ...widget };
  });
  let layouts = [];

  let row, col, rowIndex, colIndex;
  for (let item of itemsWithWidget) {
    [rowIndex, colIndex = 0] = Array.isArray(item.layout) ? item.layout : [item.layout];
    row = layouts[rowIndex] || [];
    col = row[colIndex] || [];
    col[item.order] = item;
    row[colIndex] = col;
    layouts[rowIndex] = row;
  }
  return layouts;
};

export function replaceWidgets(w1, w2, items) {
  return items.map((widget) => {
    if (widget.widgetId === w1) {
      return { ...widget, widgetId: w2 };
    } else if (widget.widgetId === w2) {
      return { ...widget, widgetId: w1 };
    }
    return widget;
  });
}
