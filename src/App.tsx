import { Suspense, useEffect } from 'react';
import { fetchProjects } from './store/features/projects/async';
import clsx from 'clsx';
import Routing from 'root/router/Routing';
import { selectApp, toggleExtendedSidebar } from 'store/features/app/slice';
import { selectPopupsActive } from 'store/features/popup/slice';
import { selectUserData } from 'store/features/user/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Sidebar from 'components/Sidebar/Sidebar';
import { toggleScroll } from 'utils/use';
// Will remove
import * as types from '@samudai_xyz/gateway-consumer-types';

// Styles in ./src/scss/app.scss

const App = () => {
  const activePopups = useTypedSelector(selectPopupsActive);
  const user = useTypedSelector(selectUserData);
  const { extendedSidebarActive, sidebarActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onToggle = () => {
    dispatch(toggleExtendedSidebar());
  };

  useEffect(() => {
    const isShowPopup = activePopups > 0;
    toggleScroll(!isShowPopup);
  }, [activePopups]);

  useEffect(() => {
    if (!user) return;
    dispatch(fetchProjects());
  }, [user]);

  return (
    <div
      className={clsx('app-container', sidebarActive && 'sidebar-active')}
    >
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
      <div className="app-content" id="app-content">
        <Suspense fallback={<>LOADING</>}>
          <Routing />
        </Suspense>
      </div>
    </div>
  );
};

export default App;
