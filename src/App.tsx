import { Suspense, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { fetchProjects } from './store/features/projects/async';
import clsx from 'clsx';
import Routing from 'root/router/Routing';
import { selectApp, toggleExtendedSidebar } from 'store/features/app/slice';
import { selectAccount } from 'store/features/common/slice';
import { selectPopupsActive } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import { toggleScroll } from 'utils/use';

const App = () => {
  const navigate = useNavigate();
  const activePopups = useTypedSelector(selectPopupsActive);
  const user = useTypedSelector(selectUserData);
  const account = useTypedSelector(selectAccount);
  const { extendedSidebarActive, sidebarActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onToggle = () => {
    dispatch(toggleExtendedSidebar());
  };
  // useEffect(() => {
  //   if (account === null) navigate('/signup');
  // }, []);

  useEffect(() => {
    const isShowPopup = activePopups > 0;
    toggleScroll(!isShowPopup);
  }, [activePopups]);

  return <Routing />;
};

export default App;
