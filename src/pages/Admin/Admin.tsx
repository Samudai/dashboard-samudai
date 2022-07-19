import React, { useEffect, useState } from 'react';
import defaultLayout from 'root/layouts/admin/layout';
import { WidgetData } from 'root/layouts/admin/types';
import { createLayout, replaceWidgets } from 'root/layouts/admin/utils';
import {
  selectPopups,
  toggleAddWidget,
} from 'root/store/features/popup/popupSlice';
import {
  selectAdminWidgets,
  setLayout,
  unsetLayout,
} from 'store/features/adminLayout/adminLayout';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AdminWidget from 'components/AdminWidget';
import Header from 'components/Header/Header';
import {AddWidget} from 'components/@popups';
import Button from 'ui/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import PlusIcon from 'ui/SVG/PlusIcon';
import './Admin.scss';

const Admin = ({}) => {
  const [isDraggable, setDraggable] = useState<boolean>(false);
  const [currentWidget, setCurrentWidget] = useState<WidgetData | null>(null);
  const { items: widgets } = useTypedSelector(selectAdminWidgets);
  const { isAddWidget } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget(!isAddWidget));
  };

  const onReplaceWidgets = (w1: WidgetData, w2: WidgetData) => {
    const layout = replaceWidgets(widgets, w1, w2);
    dispatch(setLayout(layout));
  };

  useEffect(() => {
    dispatch(setLayout(defaultLayout));
    return () => {
      dispatch(unsetLayout());
    };
  }, []);

  if (!widgets.length) return null;

  return (
    <React.Fragment>
      <Header hello />
      <div className="page-admin">
        <div className="container page-admin__container">
          <RouteHeader
            className="page-admin__header"
            title="DAO1 Activity Dashboard"
          >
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
            {createLayout(widgets).map((row, rowId) => (
              <div
                className={`page-admin__row page-admin__row_${rowId}`}
                key={rowId}
              >
                {row.map((col, colId) => (
                  <div className="page-admin__col" key={colId}>
                    {col.map((widget) => (
                      <AdminWidget
                        currentWidget={currentWidget}
                        setCurrentWidget={setCurrentWidget}
                        isDraggable={isDraggable}
                        setDraggable={setDraggable}
                        onDrop={onReplaceWidgets}
                        widget={widget}
                        key={widget.name}
                      />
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
