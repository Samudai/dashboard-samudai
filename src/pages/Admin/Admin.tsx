import React, { useEffect } from 'react';
import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import {
  selectAdminWidgets,
  setLayout,
  unsetLayout,
} from '@store/features/adminLayout/adminLayout';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import { createLayout, getWidgetComponent } from '@/layouts/admin/utils';
import defaultLayout from '@/layouts/admin/layout';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import Header from '@components/Header/Header';
import AddWidget from '@components/_popups_/AddWidget/AddWidget';
import AdminWidget from '@components/_groups_/Admin/AdminWidget';
import './Admin.scss';

const Admin = ({}) => {
  const { items: widgets } = useTypedSelector(selectAdminWidgets);
  const dispatch = useTypedDispatch();

  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget());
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
            {createLayout(widgets).map((row, rowId) => (
              <div className={`page-admin__row page-admin__row_${rowId}`} key={rowId}>
                {row.map((col, colId) => (
                  <div className="page-admin__col" key={colId}>
                    {col.map((widget) => <AdminWidget widget={widget} key={widget.name}  />)}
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
