import { useEffect } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { selectAccount, selectPushSDKSocket, selectSocket } from './store/features/common/slice';
import connectSocket, { connectPushSDKSocket } from './utils/notification/connectSocket';
import Routing from 'root/router/routing';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';
import FastNotifications from 'components/FastNotifications';
import Menu from 'components/menu/menu';
import listenNotification, { listenPushNotification } from 'utils/notification/listenNotification';
import { getMemberId } from 'utils/utils';
import { onClick as onClickAnalyticsHook } from 'utils/analytics';
import Prompt from 'pages/onboarding/Prompts';
const socket = store.getState().commonReducer.socket;

const App = () => {
    const navigate = useNavigate();
    const account = useTypedSelector(selectAccount);
    const pushSDKSocket = useTypedSelector(selectPushSDKSocket);

    (window as any).navigate = navigate;


    useEffect(() => {
        window.addEventListener('click', onClickAnalyticsHook);

        return () => window.removeEventListener('click', onClickAnalyticsHook);
    }, []);

    useEffect(() => {
        const member_id = getMemberId();
        if (member_id) connectSocket(member_id);

        listenNotification();
    }, [socket]);

    useEffect(() => {
        if (account && !pushSDKSocket) connectPushSDKSocket(account);

        listenPushNotification();
    }, [account, pushSDKSocket]);

    // useEffect(() => {
    //     window.addEventListener('click', (e) => {
    //         console.log('click', e);
    //     });
    // }, []);

    return (
        <React.Fragment>
            <Menu />
            <FastNotifications />
            <Routing />
            <Prompt />
        </React.Fragment>
    );
};

export default App;
