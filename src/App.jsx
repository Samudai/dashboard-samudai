import React from 'react';
import cn from 'classnames';
import { useSelector, useDispatch } from 'react-redux';

import Sidebar from '@components/Sidebar/Sidebar';
import { toggleSidebar } from './store/features/app/appSlice';

const App = ({}) => {
  const { sidebarActive } = useSelector((state) => state.app);
  const dispatch = useDispatch();

  const onToggle = () => {
    dispatch(toggleSidebar());
  };

  return (
    <div className="app-container">
      <div className="app-sidebar">
        <Sidebar onToggle={onToggle} mini />
        <Sidebar onToggle={onToggle} className={cn('app-sidebar-extended', { active: sidebarActive })} />
      </div>
      <div className="app-content" style={{ height: '100vh', flexGrow: 1 }}></div>
    </div>
  );
};

export default App;
