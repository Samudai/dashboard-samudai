import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import routes from './routes';
import Login from '@pages/Login/Login';
import Admin from '@pages/Admin/Admin';
import Dashboard from '@pages/Dashboard/Dashboard';
import ProjectBoard from '@pages/ProjectBoard/ProjectBoard';
import ProjectSummary from '@pages/ProjectSummary/ProjectSummary';

const TemporaryRoute = ({ title }) => <span style={{ color: '#fff' }}>{title}</span>;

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
      <Route path={routes.projectSummary} element={<ProjectSummary />} />
      {/* <Route path={routes.projectBoard} element={<ProjectBoard />} /> */}
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      <Route path={routes.jobsBoard} element={<TemporaryRoute title="Jobs Board" />} />
      <Route path={routes.team} element={<TemporaryRoute title="Team" />} />
      <Route path="*" element={<Navigate to={routes.projectSummary} />} />
    </Routes>
  );
};

export default Routing;
