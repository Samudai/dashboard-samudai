import React, { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { selectUserData } from 'store/features/user/slice';
import useLogin from 'hooks/useLogin';
import { useTypedSelector } from 'hooks/useStore';
import routes from './routes';
import { replaceParam } from './utils';
// Subpages
import MessagesClans from 'components/@pages/messages/elements/Clans';
import MessagesCollaboration from 'components/@pages/messages/elements/Collaboration';
import MessagesPersonal from 'components/@pages/messages/elements/Personal';
import NotificationMessages from 'components/@pages/notification/subpages/Messages';
import NotificationIndex from 'components/@pages/notification/subpages/Payments';
import NotificationReviews from 'components/@pages/notification/subpages/Reviews';
import DiscussionsIndex from 'components/@pages/dicussions/view/DiscussionsIndex';
import DiscussionsChat from 'components/@pages/dicussions/view/DiscussionsChat';

// Pages
const Login = React.lazy(() => import('pages/Login/Login'));
const Dashboard = React.lazy(() => import('pages/Dashboard/Dashboard'));
const Profile = React.lazy(() => import('pages/profile'));
const ProjectsBoard = React.lazy(() => import('pages/projects/[id]/board'));
const TotalProjects = React.lazy(() => import('pages/projects'));
const SignUp = React.lazy(() => import('pages/sign-up'));
const Payments = React.lazy(() => import('pages/payments'));
const Discussions = React.lazy(() => import('pages/discussions'));
const Connections = React.lazy(() => import('pages/connections'));
const Messages = React.lazy(() => import('pages/messages'));
const Notifications = React.lazy(() => import('pages/notifications'));
const Project = React.lazy(() => import('pages/projects/[id]'));
const Discovery = React.lazy(() => import('pages/discovery'));
const Team = React.lazy(() => import('pages/team'));
const Jobs = React.lazy(() => import('pages/jobs')); 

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
      <Route path={routes.dashboard} element={<Dashboard />} />
      <Route path={routes.profile} element={<Profile />} />
      <Route path={routes.projectsTotal} element={<TotalProjects />} />
      <Route path={routes.project} element={<Project />} />
      <Route path={routes.projectsBoard} element={<ProjectsBoard />} />
      <Route path={routes.payments} element={<Payments />} />
      <Route path={routes.dicussions} element={<Discussions />}>
        <Route index element={<DiscussionsIndex />} />  
        <Route path=":id" element={<DiscussionsChat />} />  
      </Route>
      <Route path={routes.connections} element={<Connections />} />
      <Route path={routes.messages + '/*'} element={<Messages />}>
        <Route index element={<MessagesPersonal />} />
        <Route path="clans" element={<MessagesClans />} />
        <Route path="collaboration" element={<MessagesCollaboration />} />
        <Route path="*" element={<Navigate to="" />} />
      </Route>
      <Route path={routes.notifications + '/*'} element={<Notifications />}>
        <Route index element={<NotificationIndex />} />
        <Route path="reviews" element={<NotificationReviews />} />
        <Route path="messages" element={<NotificationMessages />} />
        <Route path="*" element={<Navigate to="" />} />
      </Route>
      <Route path={routes.discovery} element={<Discovery />} />
      <Route path={routes.team} element={<Team />} />
      <Route path={routes.jobs} element={<Jobs />} />
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      {!user && <Route path={routes.login} element={<Login />} />}
      <Route
        path="*"
        element={<Navigate to={replaceParam(routes.dashboard, 'id', '1')} />}
      />
    </Routes>
  );
};

export default Routing;
