import React, { useEffect } from 'react';
import clsx from 'clsx';
import { selectUserData } from '@store/features/user/userSlice';
import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import { selectApp, toggleSidebar } from '@store/features/app/appSlice';
import { fetchNotifications } from './store/notifications/fetchNotifications';
import { fetchProjects } from './store/features/projects/projectsAsync';
import Routing from '@/router/Routing';
import Sidebar from '@components/Sidebar/Sidebar';
import RootPopups from '@components/_popups_/root';

const App = () => {
  const user = useTypedSelector(selectUserData);
  const { sidebarActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onToggle = () => {
    dispatch(toggleSidebar());
  };

  useEffect(() => {
    if (!user) return;
    fetchNotifications(dispatch);
    dispatch(fetchProjects());
  }, [user]);

  return (
    <div className="app-container">
      <div className={clsx('app-sidebar-extended', { active: sidebarActive })}>
        <Sidebar onToggle={onToggle} />
      </div>
      <div className="app-sidebar">
        <Sidebar onToggle={onToggle} mini />
      </div>
      <div className="app-content">
        <Routing />
      </div>
      <RootPopups />
    </div>
  );
};

export default App;
