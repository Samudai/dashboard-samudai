import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getLayouts, replaceWidgets } from './helper';
import { setWidgets, unsetWidgets } from '@/store/features/adminWidget/adminWidgetSlice';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import { adminWidgetSelector } from '@/store/selectors';
import defaultLayout from '@/store/features/adminWidget/defaultLayout';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import Header from '@components/Header/Header';
import AddWidget from '@components/_popups_/AddWidget/AddWidget';
import CustomTransition from '@components/CustomTransition/CustomTransition';
import DraggableWidget from './DraggableWidget';
import './Admin.scss';

const Admin = ({}) => {
  const { items } = useSelector(adminWidgetSelector);
  const dispatch = useDispatch();
  const currentWidgetState = useState(null);
  const [allowDrag, setAllowDrag] = useState(false);
  
  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget());
  };

  const toggleDrag = () => {
    setAllowDrag(!allowDrag);
  };

  const reoderItems = (w1, w2) => {
    let newItems = replaceWidgets(w1, w2, items);
    dispatch(setWidgets(newItems));
  };

  useEffect(() => {
    dispatch(setWidgets(defaultLayout));
    return () => dispatch(unsetWidgets());
  }, []);

  if (!items.length) return null;

  return (
    <React.Fragment>
      <Header hello />
      <div className="page-admin">
        <div className="container page-admin__container">
          <RouteHeader className="page-admin__header" title="DAO1 Activity Dashboard">
            <div className="page-admin__header-right">
              <div className="page-admin__widget">
                <Button
                  id="addwidget-btn"
                  className="page-admin__widget-btn"
                  onClick={onClickWidgetBtn}
                >
                  <PlusIcon />
                  Add Widget
                </Button>
                <AddWidget className="page-admin__widget-popup" />
              </div>
            </div>
          </RouteHeader>
          <div className="page-admin__dashboard">
            {getLayouts(items).map((row, rowId) => (
              <div className={`page-admin__row page-admin__row_${rowId}`} key={rowId}>
                {row.map((col, colId) => (
                  <div className="page-admin__col" key={colId}>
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
                          <Component isDraggable={widget.isDraggable} />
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
    </React.Fragment>
  );
};

export default Admin;
