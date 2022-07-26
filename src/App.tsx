import { useEffect } from 'react';
import { fetchProjects } from './store/features/projects/projectsAsync';
import { fetchNotifications } from './store/notifications/fetchNotifications';
import clsx from 'clsx';
import Routing from 'root/router/Routing';
import { selectApp, toggleExtendedSidebar } from 'store/features/app/appSlice';
import { selectUserData } from 'store/features/user/userSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { Activity } from 'components/@popups';
import Sidebar from 'components/Sidebar/Sidebar';

// Styles in ./src/scss/app.scss

const App = () => {
  const user = useTypedSelector(selectUserData);
  const { extendedSidebarActive, sidebarActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onToggle = () => {
    dispatch(toggleExtendedSidebar());
  };

  useEffect(() => {
    if (!user) return;
    fetchNotifications(dispatch);
    dispatch(fetchProjects());
  }, [user]);

  return (
    <div className={clsx('app-container', sidebarActive && 'sidebar-active')}>
      <div
        className={clsx('app-sidebar-extended', {
          active: extendedSidebarActive,
        })}
      >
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
