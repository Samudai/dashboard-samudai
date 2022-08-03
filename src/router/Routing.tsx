import { Routes, Route, Navigate } from 'react-router-dom';
import routes from './routes';
import Login from 'pages/Login/Login';
import Admin from 'pages/Admin/Admin';
import Dashboard from 'pages/Dashboard/Dashboard';
import ProjectBoard from 'pages/ProjectBoard/ProjectBoard';
import ProjectSummary from 'pages/ProjectSummary/ProjectSummary';
import { useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/userSlice';
import SignUp from 'pages/SignUp/SignUp';
import DevModals from 'pages/DevModals/DevModals';

const TemporaryRoute = ({ title }: { title?: string }) => <span style={{ color: '#fff' }}>{title}</span>;

const Routing = () => {
  const user = useTypedSelector(selectUserData);

  // if (!user) {
  //   return (
  //     <Routes>
  //       <Route path={routes.login} element={<Login />} />
  //       <Route path="*" element={<Navigate to={routes.login} />} />
  //     </Routes>
  //   );
  // }

  return (
    <Routes>
      <Route path={routes.signUp} element={<SignUp />} />
      <Route path={routes.dashboardAdmin} element={<Admin />} />
      <Route path={routes.daoActivity} element={<Dashboard />} />
      <Route path={routes.projectSummary} element={<ProjectSummary />} />
      <Route path={routes.projectBoard} element={<ProjectBoard />} />
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      <Route path={routes.jobsBoard} element={<TemporaryRoute title="Jobs Board" />} />
      <Route path={routes.team} element={<TemporaryRoute title="Team" />} />
      <Route path="dev-modals" element={<DevModals />} />
      <Route path="*" element={<Navigate to="dev-modals" />} />
    </Routes>
  );
};

export default Routing;
