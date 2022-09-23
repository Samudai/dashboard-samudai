// import styles from './main.layout.module.scss';
import React, { Suspense, useEffect } from 'react';
import clsx from 'clsx';
import { IRoute } from 'root/router/types';
import { selectApp, toggleExtendedSidebar } from 'store/features/app/slice';
import { fetchProjects } from 'store/features/projects/async';
import { selectUserData } from 'store/features/user/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import Sidebar from 'components/Sidebar/Sidebar';
import styles from './main-layout.module.scss';

interface MainLayoutProps {
  component: IRoute['component'];
  sidebar: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ sidebar, component: Component }) => {
  const user = useTypedSelector(selectUserData);
  const { extendedSidebarActive, sidebarActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onToggle = () => {
    dispatch(toggleExtendedSidebar());
  };

  useEffect(() => {
    if (!user) return;
    dispatch(fetchProjects());
  }, [user]);

  return (
    <div className={clsx(styles.root, sidebarActive && styles.rootSidebar)}>
      {sidebar && (
        <React.Fragment>
          <div
            className={clsx(
              styles.sidebarExtended,
              extendedSidebarActive && styles.sidebarActive
            )}
          >
            <Sidebar onToggle={onToggle} />
          </div>
          <div className={styles.sidebar}>
            <Sidebar onToggle={onToggle} mini />
          </div>
        </React.Fragment>
      )}
      <div className={styles.content} id="app-content">
        <Suspense fallback={<Loader />}>
          <Component />
        </Suspense>
      </div>
    </div>
  );
};

export default MainLayout;
