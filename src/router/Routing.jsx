import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import routes from './routes';
import Login from '@pages/Login/Login';
import Admin from '@pages/Admin/Admin';
import Dashboard from '@pages/Dashboard/Dashboard';
import ProjectsBoard from '@pages/ProjectsBoard/ProjectsBoard';

const Routing = ({}) => {
  const { isAuth } = useSelector((state) => state.user);

  if (!isAuth) {
    return (
      <Routes>
        <Route path={routes.login} element={<Login />} />
        <Route path="*" element={<Navigate to={routes.login} />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path={routes.dashboard} element={<Admin />} />
      <Route path={routes.daoActivity} element={<Dashboard />} />
      <Route path={routes.projectBoard} element={<ProjectsBoard />} />
      <Route
        path={routes.jobsBoard}
        element={<span style={{ color: '#fff' }}>Jobs Board</span>}
      />
      <Route path={routes.team} element={<span style={{ color: '#fff' }}>Team</span>} />
      <Route path="*" element={<Navigate to={routes.projectBoard} />} />
    </Routes>
  );
};

export default Routing;
