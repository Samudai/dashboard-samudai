import { useEffect } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import connectSocket from './utils/notification/connectSocket';
import Routing from 'root/router/routing';
import store from 'store/store';
import FastNotifications from 'components/FastNotifications';
import Menu from 'components/menu/menu';
import listenNotification from 'utils/notification/listenNotification';
import { getMemberId } from 'utils/utils';

const socket = store.getState().commonReducer.socket;

const App = () => {
    const navigate = useNavigate();

    (window as any).navigate = navigate;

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
