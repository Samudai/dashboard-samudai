import { useEffect } from 'react';
import { fetchProjects } from './store/features/projects/projectsAsync';
import { fetchNotifications } from './store/notifications/fetchNotifications';
import clsx from 'clsx';
import Routing from 'root/router/Routing';
import { selectApp, toggleSidebar } from 'store/features/app/appSlice';
import { selectUserData } from 'store/features/user/userSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Sidebar from 'components/Sidebar/Sidebar';
import { Activity } from 'components/@popups';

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
      <Activity />
    </div>
  );
};

export default App;
