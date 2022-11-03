import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Web3Modal from 'web3modal';
import MainLayout from 'root/layouts/main/main.layout';
import { changeUrl, selectUrl } from 'store/features/common/slice';
import { selectUserData } from 'store/features/user/slice';
import useLogin from 'hooks/useLogin';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import BotsTemp from 'pages/DiscordTemp/BotsTemp';
import DiscordTemp from 'pages/DiscordTemp/DiscordTemp';
import GCalDao from 'pages/Gcal/GcalDao';
import GCalUser from 'pages/Gcal/GcalUser';
import GithubOrg from 'pages/GitHub/GithubOrg';
import GithubUser from 'pages/GitHub/GithubUser';
import Invite from 'pages/Invite/Invite';
import Login from 'pages/Login/Login';
import Notion from 'pages/Notion/Notion';
import PipelineFormPage from 'pages/pipeline-form';
import SignUp from 'pages/sign-up/SignUp';
import CheckFile from 'utils/CheckFile';
import ProtectedRoutes from './ProtectedRoutes';
import { router } from './routes';

const Routing = () => {
  const user = useTypedSelector(selectUserData);
  const navigate = useNavigate();
  const { checkAuth } = useLogin();
  const web3Modal = new Web3Modal({ cacheProvider: true });
  const urlLoad = useTypedSelector(selectUrl);
  const dispatch = useTypedDispatch();
  const [url, setUrl] = useState<string>(urlLoad!);

  useEffect(() => {
    const locationCheck = [
      '/gcaluser',
      '/gcaldao',
      '/githubuser',
      '/githuborg',
      '/notion',
      '/discord',
      '/bot',
    ];
    const check = async () => {
      if (!!web3Modal.cachedProvider) {
        locationCheck.forEach(
          (val) => window.location.pathname.includes(val) && navigate(url)
        );
        let url = window.location.href.replace(window.location.origin, '');
        if (!urlLoad) {
          if (url === '/' || url === '/login' || url === '/signup' || url === '/')
            url = '/dashboard/1';
          dispatch(changeUrl({ url: url }));
          setUrl(url);
        }
        navigate('/check');
      } else {
        navigate(url);
      }
    };
    if (window.location.pathname.split('/')[2] === 'form') {
      navigate(window.location.pathname);
    } else {
      check();
    }
  }, []);

  useEffect(() => {
    process.env.REACT_APP_ENV !== 'production' && checkAuth();
  }, []);

  const filteredRoutes = router.filter((route) => {
    if (user && route.access.includes('authorization')) return false;

    // For development ↓
    if (route.path === '*') return true;

    // For production ↓

    // if(!user && !route.access.includes('authorization')) return false;

    // if(route.path === "*" || route.access.length === 0) return true;

    // if(!user) return false;

    // if(!route.access.includes(user.role)) return false;

    return true;
  });

  return (
    <Routes>
      {process.env.REACT_APP_ENV !== 'production' && (
        <Route path="/login" element={<Login />} />
      )}
      <Route path="" element={<SignUp />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/discord" element={<DiscordTemp />} />
      <Route path="/bot" element={<BotsTemp />} />
      <Route path="/githubuser" element={<GithubUser />} />
      <Route path="/notion" element={<Notion />} />
      <Route path="/githuborg" element={<GithubOrg />} />
      <Route path="/gcaluser" element={<GCalUser />} />
      <Route path="/gcaldao" element={<GCalDao />} />
      <Route path="/:formid/form" element={<PipelineFormPage />} />
      <Route path="/check" element={<CheckFile />} />
      <Route path="/invite/project/:inviteid" element={<Invite />} />
      <Route element={<ProtectedRoutes />}>
        {filteredRoutes.map((route) => (
          <Route
            path={route.path}
            element={<MainLayout component={route.component} sidebar={route.sidebar} />}
            key={route.path}
          >
            {route.children &&
              route.children.map(({ component: Comp, ...route }) => (
                <Route path={route.path} element={<Comp />} key={route.path} />
              ))}
          </Route>
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/signup" />} />
    </Routes>
  );
};

export default Routing;
