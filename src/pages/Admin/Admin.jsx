import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getLayouts } from './helper';
import { setWidgets, unsetWidgets } from '@/store/features/widget/widgetSlice';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import defaultLayout from '@/store/features/widget/defaultLayout';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import TrashIcon from '@ui/SVG/TrashIcon';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import AddWidget from '@components/_popups_/AddWidget/AddWidget';
import CustomTransition from '@components/CustomTransition/CustomTransition';
import './Admin.scss';
import DraggableWidget from './DraggableWidget';

const Admin = ({}) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.widgets);
  const currentWidgetState = useState(null);
  const [allowDrag, setAllowDrag] = useState(false);

  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget());
  };

  const toggleDrag = () => {
    setAllowDrag(!allowDrag);
  };

  const reoderItems = (w1Id, w2Id) => {
    let newItems = items.map((widget) => {
      if (widget.widgetId === w1Id) {
        return { ...widget, widgetId: w2Id };
      } else if (widget.widgetId === w2Id) {
        return { ...widget, widgetId: w1Id };
      }
      return widget;
    });
    dispatch(setWidgets(newItems));
  };

  useEffect(() => {
    dispatch(setWidgets(defaultLayout));
    return () => dispatch(unsetWidgets());
  }, []);

  return (
    <div className="p-admin">
      <div className="container p-admin__container">
        <RouteHeader className="p-admin__header" title="DAO1 Activity Dashboard">
          <div className="p-admin__header-right">
            {/* <button className="p-admin__header-btn-remove">
              <TrashIcon />
            </button> */}
            <div className="p-admin__widget">
              <Button className="p-admin__widget-btn" onClick={onClickWidgetBtn}>
                <PlusIcon />
                Add Widget
              </Button>
              <AddWidget className="p-admin__widget-popup" />
            </div>
          </div>
        </RouteHeader>
        <div className="p-admin__dashboard">
          {getLayouts(items).map((row, rowId) => (
            <div className={`p-admin__row p-admin__row_${rowId}`} key={rowId}>
              {row.map((col, colId) => (
                <div className="p-admin__col" key={colId}>
                  {col.map(({ Component, ...widget }) => (
                    <CustomTransition
                      classNames="block"
                      timeout={250}
                      key={widget.name}
                      in={widget.active}
                    >
                      <DraggableWidget
                        allowDrag={allowDrag}
                        currentWidgetState={currentWidgetState}
                        toggleDrag={toggleDrag}
                        onReorder={reoderItems}
                        widget={widget}
                      >
                        <Component mini={widget.isMini} isDraggable={widget.isDraggable} />
                      </DraggableWidget>
                    </CustomTransition>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
