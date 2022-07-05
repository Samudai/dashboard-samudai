import React, { useEffect } from 'react';
import cn from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar } from './store/features/app/appSlice';
import { getUserState } from './store/selectors';
import { fetchNotifications } from './store/notifications/fetchNotifications';
import { fetchProjects } from './store/features/projects/projectsAsync';
import Routing from '@/router/Routing';
import Sidebar from '@components/Sidebar/Sidebar';

const App = ({}) => {
  const { isAuth } = useSelector(getUserState);
  const { sidebarActive } = useSelector((state) => state.app);
  const dispatch = useDispatch();

  const onToggle = () => {
    dispatch(toggleSidebar());
  };

  useEffect(() => {
    if (!isAuth) return;
    fetchNotifications(dispatch);
    dispatch(fetchProjects());
  }, [isAuth]);

  return (
    <div className="app-container">
      <div className={cn('app-sidebar-extended', { active: sidebarActive })}>
        <Sidebar onToggle={onToggle} />
      </div>
      <div className="app-sidebar">
        <Sidebar onToggle={onToggle} mini />
      </div>
      <div className="app-content">
        <Routing />
      </div>
    </div>
  );
};

export default App;
