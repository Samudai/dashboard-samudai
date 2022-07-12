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
