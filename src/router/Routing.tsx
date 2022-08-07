import { Routes, Route, Navigate } from 'react-router-dom';
import routes from './routes';
import Login from 'pages/Login/Login';
import Admin from 'pages/DAO/DAO';
import Dashboard from 'pages/Dashboard/Dashboard';
import ProjectBoard from 'pages/ProjectBoard/ProjectBoard';
import ProjectSummary from 'pages/ProjectSummary/ProjectSummary';
import { useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/slice';
import SignUp from 'pages/SignUp/SignUp';
import DevModals from 'pages/DevModals/DevModals';
import Payments from 'pages/Payments/Payments';

const TemporaryRoute = ({ title }: { title?: string }) => <span style={{ color: '#fff' }}>{title}</span>;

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
      <Route path={routes.dao} element={<Admin />} />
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
