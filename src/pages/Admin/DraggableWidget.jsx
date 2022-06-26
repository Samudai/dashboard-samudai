import React, { useEffect } from 'react';
import cn from 'classnames';

const DraggableWidget = ({
  children, currentWidgetState, allowDragState, onReorder, widget
}) => {
  const [currentWidget, setCurrentWidget] = currentWidgetState; 
  const [allowDrag, setAllowDrag] = allowDragState;
  const {isDraggable, widgetId} = widget;

  const dblClickHandler = (e) => {
    setAllowDrag(!allowDrag);
  };

  const clickOutsideHandler = (e) => {
    if(!e.target.closest('.block') && allowDrag) {
      setAllowDrag(false);
    }
  }

  const startHandler = (e) => {
    setCurrentWidget(widget);
    e.currentTarget.style.opacity = 0.4;
  };

  const overHandler = (e) => {
    e.preventDefault();
    if(currentWidget?.widgetId === widgetId) return;
    let closest = e.target.closest('.block')
    if(closest) {
      closest.classList.add("over");
    }
  };

  const leaveHandler = (e) => {
    e.target.classList.remove("over");
  }

  const endHandler = (e) => {
    setCurrentWidget(null);
    e.currentTarget.style.opacity = "";
  };

  const dropHandler = (e) => {
    e.preventDefault();
    onReorder(currentWidget.widgetId, widgetId);
    setAllowDrag(false);
  };

  useEffect(() => {
    window.addEventListener("click", clickOutsideHandler);
    return () => window.removeEventListener("click", clickOutsideHandler);
  });
  
  return React.cloneElement(children, isDraggable ? {
    draggable: allowDrag,
    className: allowDrag && "can-drag",
    onDoubleClick: dblClickHandler,
    onDragStart: startHandler,
    onDragEnd: endHandler,
    onDragOver: overHandler,
    onDragLeave: leaveHandler,
    onDrop: dropHandler
  } : null);
}

export default DraggableWidget;