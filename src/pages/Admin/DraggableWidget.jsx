import React from 'react';

const DraggableWidget = ({
  children,
  currentWidgetState,
  allowDrag,
  toggleDrag,
  onReorder,
  widget,
}) => {
  const [currentWidget, setCurrentWidget] = currentWidgetState;
  const { isDraggable, widgetId } = widget;

  const startHandler = (e) => {
    setCurrentWidget(widget);
    e.currentTarget.style.opacity = 0.4;
  };

  const overHandler = (e) => {
    e.preventDefault();
    if (currentWidget?.widgetId === widgetId) return;
    let closest = e.target.closest('.block');
    if (closest) {
      closest.classList.add('over');
    }
  };

  const leaveHandler = (e) => {
    e.target.classList.remove('over');
  };

  const endHandler = (e) => {
    setCurrentWidget(null);
    e.currentTarget.style.opacity = '';
  };

  const dropHandler = (e) => {
    e.preventDefault();
    onReorder(currentWidget.widgetId, widgetId);
  };

  return React.cloneElement(
    children,
    isDraggable
      ? {
          draggable: allowDrag,
          extraClass: allowDrag && 'can-drag',
          isDraggableActive: allowDrag,
          onClickDrag: toggleDrag,
          onDragStart: startHandler,
          onDragEnd: endHandler,
          onDragOver: overHandler,
          onDragLeave: leaveHandler,
          onDrop: dropHandler,
        }
      : null,
  );
};

export default DraggableWidget;
