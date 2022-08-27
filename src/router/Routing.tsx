import React, { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import routes from './routes';
import useLogin from 'hooks/useLogin';
import Clans from 'pages/Messages/subpages/Clans';
import Personal from 'pages/Messages/subpages/Personal';
import Collaboration from 'pages/Messages/subpages/Collaboration';

const Login = React.lazy(() => import('pages/Login/Login'));
const Dao = React.lazy(() => import('pages/Dao/Dao'));
const Profile = React.lazy(() => import('pages/Profile/Profile'));
const ProjectsBoard = React.lazy(() => import('pages/ProjectsBoard/ProjectsBoard'));
const Projects = React.lazy(() => import('pages/Projects/Projects'));
const SignUp = React.lazy(() => import('pages/SignUp/SignUp'));
const Payments = React.lazy(() => import('pages/Payments/Payments'));
const Discussions = React.lazy(() => import('pages/Discussions/Discussions'));
const Connections = React.lazy(() => import('pages/Connections/Connections'));
const Messages = React.lazy(() => import('pages/Messages/Messages'));

const TemporaryRoute = ({ title }: { title?: string }) => (
  <span style={{ color: '#fff' }}>{title}</span>
);

const Routing = () => {
  const user = useTypedSelector(selectUserData);
  const { checkAuth } = useLogin();

  useEffect(() => {
    checkAuth();
  }, []);
  
  return (
    <Routes>
      <Route path={routes.signUp} element={<SignUp />} />
      <Route path={routes.dao} element={<Dao />} />
      <Route path={routes.profile} element={<Profile />} />
      <Route path={routes.projects} element={<Projects />} /> 
      <Route path={routes.projectsBoard} element={<ProjectsBoard />} />
      <Route path={routes.payments} element={<Payments />} />
      <Route path={routes.dicussions} element={<Discussions />} />
      <Route path={routes.connections} element={<Connections />} />
      <Route path={routes.messages + "/*"} element={<Messages />}>
        <Route path="personal" element={<Personal />} />
        <Route path="clans" element={<Clans />} />
        <Route path="collaboration" element={<Collaboration />} />
        <Route path="*" element={<Navigate to="personal" />} />
      </Route>
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      <Route path={routes.jobs} element={<TemporaryRoute title="Jobs Board" />} />
      <Route path={routes.team} element={<TemporaryRoute title="Team" />} />
      {!user && (
        <Route path={routes.login} element={<Login />} />
      )}
      <Route path="*" element={<Navigate to={routes.dao.replace(':id', '1')} />} />
    </Routes>
  );
};

export default Routing;
