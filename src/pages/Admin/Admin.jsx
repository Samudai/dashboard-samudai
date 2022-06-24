import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWidgets, unsetWidgets } from '@/store/features/widget/widgetSlice';
import { toggleAddWidget } from '@/store/features/popup/popupSlice';
import defaultLayout from '@/store/features/widget/defaultLayout';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import TrashIcon from '@ui/SVG/TrashIcon';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import AddWidget from '@components/_popups_/AddWidget/AddWidget';
import { getLayoutWidgets } from './helper';
import './Admin.scss';

let date = performance.now();

const Admin = ({}) => {
  const dispatch = useDispatch();
  const {
    widgets: { items },
  } = useSelector((state) => state);

  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget());
  };

  useEffect(() => {
    console.log((performance.now() - date) / 1000)
  })

  useEffect(() => {
    dispatch(setWidgets(defaultLayout));
    return () => dispatch(unsetWidgets());
  }, []);

  return (
    <div className="p-admin">
      <div className="container p-admin__container">
        <RouteHeader className="p-admin__header" title="DAO1 Activity Dashboard">
          <div className="p-admin__header-right">
            <button className="p-admin__header-btn-remove">
              <TrashIcon />
            </button>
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
          <div className="p-admin__col p-admin__col_big">
            {getLayoutWidgets(items, 0).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>
          <div className="p-admin__col p-admin__col_medium">
            {getLayoutWidgets(items, 1).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>

          <div className="p-admin__col p-admin__col_medium">
            {getLayoutWidgets(items, 2).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>
          <div className="p-admin__col p-admin__col_big">
            {getLayoutWidgets(items, 3).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>

          <div className="p-admin__col p-admin__col_big">
            {getLayoutWidgets(items, 4).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>
          <div className="p-admin__col p-admin__col_medium">
            {getLayoutWidgets(items, 5).map(({ Component, name, active, isMini }) => (
              <React.Fragment key={name}>
                {active && <Component mini={isMini} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
