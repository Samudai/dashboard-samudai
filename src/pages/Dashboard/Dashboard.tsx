import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DaoHead from './Dao_Components/DaoHead/DaoHead';
import DaoTabButton from './Dao_Components/DaoTabButton/DaoTabButton';
import { createLayout, replaceWidgets } from 'data/view/utils';
import { selectActiveDao } from 'store/features/common/slice';
import { selectDaoViewActive, updateLayoutView } from 'store/features/dao/slice';
import {
  useLazyGetDashboardIdQuery,
  useUpdateDashboardMutation,
} from 'store/services/Dashboard/dashboard';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AdminWidget from 'components/@pages/dashboard/elements/AdminWidget';
import Header from 'components/Header/Header';
import NotificationsExample from 'components/NotificationsExample';
import CommandIcon from 'ui/SVG/CommandIcon';
import ChartIcons from 'ui/SVG/chart';
import TeamIcon from 'ui/SVG/sidebar/TeamIcon';
import { IWidget } from 'utils/types/DAO';
import './Dashboard.scss';
import Loader from 'components/Loader/Loader';

const Dao = () => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [getDashboard, { isLoading }] = useLazyGetDashboardIdQuery();
  const [updateDashboard] = useUpdateDashboardMutation();
  const [currentWidget, setCurrentWidget] = useState<IWidget | null>(null);
  const { id, widgets } = useTypedSelector(selectDaoViewActive);
  const [fetchDashboard, setFetchDashboard] = useState<boolean>(false);
  const navigate = useNavigate();
  const { daoid } = useParams();
  useEffect(() => {
    daoid &&
      getDashboard(daoid)
        .unwrap()
        .then((res) => {
          dispatch(
            updateLayoutView({
              viewId: 1,
              widgets: res.data?.dashboards?.[0]?.widgets || widgets
              ,
            })
          );
          setFetchDashboard(true);
        })
        .catch((err) => {
          console.log(err);
        });
  }, [daoid]);

  useEffect(() => {
    fetchDashboard &&
      updateDashboard({ widgets: widgets })
        .unwrap()
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
  }, [widgets]);

  const [isDraggable, setDraggable] = useState<boolean>(false);
  const dispatch = useTypedDispatch();

  const onReplaceWidgets = (w1: IWidget, w2: IWidget) => {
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
      {/* <NotificationsExample /> */}
      <Header hello />
      {
        isLoading ? (
          <Loader />
        ) : (
          <div className="page-dao">
            <div className="container page-dao__container">
              <DaoHead />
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
                  <div className={`page-dao__row page-dao__row_${rowId}`} key={rowId}>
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
          </div>
        )}
    </React.Fragment>
  );
};

export default Dao;
