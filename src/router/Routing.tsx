import React, { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { selectUserData } from 'store/features/user/slice';
import useLogin from 'hooks/useLogin';
import { useTypedSelector } from 'hooks/useStore';
// Subpages
import MessagesClans from 'components/@pages/messages/elements/Clans';
import MessagesCollaboration from 'components/@pages/messages/elements/Collaboration';
import MessagesPersonal from 'components/@pages/messages/elements/Personal';
import NotificationMessages from 'components/@pages/notification/subpages/Messages';
import NotificationIndex from 'components/@pages/notification/subpages/Payments';
import NotificationReviews from 'components/@pages/notification/subpages/Reviews';
import routes from './routes';
import { replaceParam } from './utils';

// Pages
const Login = React.lazy(() => import('pages/Login/Login'));
const Dashboard = React.lazy(() => import('pages/Dashboard/Dashboard'));
const Profile = React.lazy(() => import('pages/Profile/Profile'));
const ProjectsBoard = React.lazy(() => import('pages/ProjectsBoard/ProjectsBoard'));
const TotalProjects = React.lazy(() => import('pages/TotalProjects/TotalProjects'));
const SignUp = React.lazy(() => import('pages/SignUp/SignUp'));
const Payments = React.lazy(() => import('pages/Payments/Payments'));
const Discussions = React.lazy(() => import('pages/Discussions/Discussions'));
const Connections = React.lazy(() => import('pages/Connections/Connections'));
const Messages = React.lazy(() => import('pages/Messages/Messages'));
const Notifications = React.lazy(() => import('pages/Notifications/Notifications'));
const Project = React.lazy(() => import('pages/Project/Project'));
const Discovery = React.lazy(() => import('pages/Discovery/Discovery'));
const DiscordTemp = React.lazy(() => import('pages/DiscordTemp/DiscordTemp'));
const BotsTemp = React.lazy(() => import('pages/DiscordTemp/BotsTemp'));
const GithubUser = React.lazy(() => import('pages/GitHub/GithubUser'));
const GithubOrg = React.lazy(() => import('pages/GitHub/GithubOrg'));
const Notion = React.lazy(() => import('pages/Notion/Notion'));
const Gcal = React.lazy(() => import('pages/Gcal/Gcal'));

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
      <Route path={routes.dicussions} element={<Discussions />} />
      <Route path={routes.connections} element={<Connections />} />
      <Route path={routes.discord} element={<DiscordTemp />} />
      <Route path={routes.bots} element={<BotsTemp />} />
      <Route path={routes.githubUser} element={<GithubUser />} />
      <Route path={routes.notion} element={<Notion />} />
      <Route path={routes.githubOrg} element={<GithubOrg />} />
      <Route path={routes.gcal} element={<Gcal />} />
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
      <Route path={routes.rewards} element={<TemporaryRoute title="Rewards" />} />
      <Route path={routes.jobs} element={<TemporaryRoute title="Jobs Board" />} />
      <Route path={routes.team} element={<TemporaryRoute title="Team" />} />
      {!user && <Route path={routes.login} element={<Login />} />}
      <Route path="*" element={<Navigate to={routes.signUp} />} />
    </Routes>
  );
};

export default Routing;
