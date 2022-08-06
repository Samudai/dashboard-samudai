import React, { useState } from 'react';
import DaoHead from './Dao_Components/DaoHead/DaoHead';
import DaoTabButton from './Dao_Components/DaoTabButton/DaoTabButton';
import { WidgetData } from 'root/layouts/admin/types';
import { createLayout, replaceWidgets } from 'root/layouts/admin/utils';
import {
  selectPopups,
  toggleAddWidget,
} from 'root/store/features/popup/popupSlice';
import {
  selectDaoViewActive,
  updateLayoutView,
} from 'store/features/dao/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import DeleteView from 'components/@popups/DeleteView/DeleteView';
import AdminWidget from 'components/AdminWidget';
import Header from 'components/Header/Header';
import CommandIcon from 'ui/SVG/CommandIcon';
import ChartIcons from 'ui/SVG/chart';
import TeamIcon from 'ui/SVG/sidebar/TeamIcon';
import './DAO.scss';

const Admin = () => {
  const [isDraggable, setDraggable] = useState<boolean>(false);
  const [currentWidget, setCurrentWidget] = useState<WidgetData | null>(null);
  const { isAddWidget } = useTypedSelector(selectPopups);
  const { id, widgets } = useTypedSelector(selectDaoViewActive);
  const dispatch = useTypedDispatch();

  const onClickWidgetBtn = () => {
    dispatch(toggleAddWidget(!isAddWidget));
  };

  const onReplaceWidgets = (w1: WidgetData, w2: WidgetData) => {
    const layout = replaceWidgets(widgets, w1, w2);
    dispatch(
      updateLayoutView({
        viewId: id,
        widgets: layout,
      })
    );
  };

  if (!widgets.length) return null;

  return (
    <React.Fragment>
      <Header hello />
      <div className="page-dao">
        <div className="container page-dao__container">
          <DaoHead onClickWidgetBtn={onClickWidgetBtn} />
          <div className="page-dao__tabs">
            <DaoTabButton
              className="page-dao__tabs-btn page-dao__tabs-btn_explore"
              title="Explore DAOs"
              icon={<CommandIcon />}
            />
            <DaoTabButton
              className="page-dao__tabs-btn page-dao__tabs-btn_contributors"
              title="Find Contributors"
              icon={<TeamIcon />}
            />
            <DaoTabButton
              className="page-dao__tabs-btn page-dao__tabs-btn_find"
              title="Find Captains"
              icon={<ChartIcons.User />}
            />
          </div>
          <div className="page-dao__dashboard">
            {createLayout(widgets).map((row, rowId) => (
              <div
                className={`page-dao__row page-dao__row_${rowId}`}
                key={rowId}
              >
                {row.map((col, colId) => (
                  <div className="page-dao__col" key={colId}>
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
        <DeleteView />
      </div>
    </React.Fragment>
  );
};

export default Admin;
