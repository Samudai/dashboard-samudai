import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import routes from './routes';

const Login = React.lazy(() => import('pages/Login/Login'));
const DAO = React.lazy(() => import('pages/DAO/DAO'));
const Dashboard = React.lazy(() => import('pages/Dashboard/Dashboard'));
const ProjectBoard = React.lazy(() => import('pages/ProjectBoard/ProjectBoard'));
const ProjectSummary = React.lazy(() => import('pages/ProjectSummary/ProjectSummary'));
const DevModals = React.lazy(() => import('pages/DevModals/DevModals'));
const SignUp = React.lazy(() => import('pages/SignUp/SignUp'));
const Payments = React.lazy(() => import('pages/Payments/Payments'));

const TemporaryRoute = ({ title }: { title?: string }) => (
  <span style={{ color: '#fff' }}>{title}</span>
);

const Routing = () => {
  const user = useTypedSelector(selectUserData);

  if (!user) {
    return (
      <Routes>
        <Route path={routes.login} element={<Login />} />
        <Route path="*" element={<Navigate to={routes.login} />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path={routes.signUp} element={<SignUp />} />
      <Route path={routes.dao} element={<DAO />} />
      <Route path={routes.daoProfile} element={<Dashboard />} />
      <Route path={routes.projects} element={<ProjectSummary />} />
      <Route path={routes.projectsBoard} element={<ProjectBoard />} />
      <Route path={routes.payments} element={<Payments />} />
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      <Route path={routes.jobs} element={<TemporaryRoute title="Jobs Board" />} />
      <Route path={routes.team} element={<TemporaryRoute title="Team" />} />
      <Route path="dev-modals" element={<DevModals />} />
      <Route path="*" element={<Navigate to={routes.payments} />} />
    </Routes>
  );
};

export default Routing;
