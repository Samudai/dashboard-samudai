import { useEffect, useState } from 'react';
import React from 'react';
import { useTypedDispatch } from './hooks/useStore';
import { selectSocket } from './store/features/common/slice';
import connectSocket from './utils/notification/connectSocket';
import { Socket } from 'socket.io-client';
import Routing from 'root/router/routing';
import { setNotificationSocket } from 'store/features/common/slice';
import { selectPopupsActive } from 'store/features/popup/slice';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';
import FastNotifications from 'components/FastNotifications';
import listenNotification from 'utils/notification/listenNotification';
import { toggleScroll } from 'utils/use';
import { getMemberId } from 'utils/utils';
import Menu from 'components/menu/menu';
import { useNavigate } from 'react-router-dom';


const socket = store.getState().commonReducer.socket;
const provider = store.getState().commonReducer.provider;

const App = () => {
  const dispatch = useTypedDispatch();
  const activePopups = useTypedSelector(selectPopupsActive);
  const navigate = useNavigate();

  (window as any).navigate = navigate;

  // useEffect(() => {
  //   const isShowPopup = activePopups > 0;
  //   toggleScroll(!isShowPopup);
  // }, [activePopups]);

  useEffect(() => {
    const member_id = getMemberId();
    if (member_id) connectSocket(member_id);

    listenNotification();
  }, [socket]);

  return (
    <React.Fragment>
      <Menu />
      <FastNotifications />
      <Routing />
    </React.Fragment>
  );
};

export default App;
