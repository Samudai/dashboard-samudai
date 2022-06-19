import React from 'react';
import cn from 'classnames';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar } from './store/features/app/appSlice';
import routes from './routes';
import Sidebar from '@components/Sidebar/Sidebar';
import Header from '@components/Header/Header';
import Admin from '@pages/Admin/Admin';

const App = ({}) => {
  const { sidebarActive } = useSelector((state) => state.app);
  const dispatch = useDispatch();

  const onToggle = () => {
    dispatch(toggleSidebar());
  };

  return (
    <div className="app-container">
      <div className={cn('app-sidebar-extended', { active: sidebarActive })}>
        <Sidebar onToggle={onToggle} />
      </div>
      <div className="app-sidebar">
        <Sidebar onToggle={onToggle} mini />
      </div>
      <div className="app-content">
        <Header />
        <Routes>
          <Route path={routes.admin} element={<Admin />} />
          <Route path={routes.projectBoard} element={<span style={{ color: '#fff' }}>Project Board</span>} />
          <Route path={routes.jobsBoard} element={<span style={{ color: '#fff' }}>Jobs Board</span>} />
          <Route path={routes.team} element={<span style={{ color: '#fff' }}>Team</span>} />
          <Route path="*" element={<Navigate to={routes.admin} />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
