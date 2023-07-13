import { useEffect } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { selectAccount, selectPushSDKSocket } from './store/features/common/slice';
import connectSocket, { connectPushSDKSocket } from './utils/notification/connectSocket';
import {
    DisclaimerComponent,
    RainbowKitProvider,
    darkTheme,
    getDefaultWallets,
} from '@rainbow-me/rainbowkit';
import { WagmiConfig, configureChains, createConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { publicProvider } from 'wagmi/providers/public';
import Routing from 'root/router/routing';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';
import Prompt from 'pages/onboarding/Prompts';
import FastNotifications from 'components/FastNotifications';
import Menu from 'components/menu/menu';
import { onClick as onClickAnalyticsHook } from 'utils/analytics';
import listenNotification, { listenPushNotification } from 'utils/notification/listenNotification';
import { getMemberId } from 'utils/utils';
import '@rainbow-me/rainbowkit/styles.css';
import "@lottiefiles/lottie-player";
import { TriviaNotification } from 'ui/trivia-notification';

const socket = store.getState().commonReducer.socket;

const App = () => {
    const navigate = useNavigate();
    const account = useTypedSelector(selectAccount);
    const pushSDKSocket = useTypedSelector(selectPushSDKSocket);

    const { chains, publicClient } = configureChains(
        [mainnet],
        [alchemyProvider({ apiKey: process.env.REACT_APP_ALCHEMY_ETHEREUM! }), publicProvider()]
    );

    const { connectors } = getDefaultWallets({
        appName: 'Samudai App',
        projectId: '8b60825811388c0a7b52f78296af99f3',
        chains,
    });

    const wagmiConfig = createConfig({
        autoConnect: true,
        connectors,
        publicClient,
    });

    const Disclaimer: DisclaimerComponent = ({ Text, Link }) => (
        <Text>
            By connecting your wallet, you agree to the{' '}
            <Link href="https://samudai.xyz/terms">Terms of Service</Link> and acknowledge you have
            read and understand the{' '}
            <Link href="https://samudai.xyz/privacy-policy">privacy policy</Link>
        </Text>
    );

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
            <WagmiConfig config={wagmiConfig}>
                <RainbowKitProvider
                    appInfo={{
                        appName: 'Samudai App',
                        learnMoreUrl: 'https://samudai.xyz',
                        disclaimer: Disclaimer,
                    }}
                    chains={chains}
                    theme={darkTheme({ overlayBlur: 'small' })}
                >
                    <Menu />
                    <FastNotifications />
                    <Routing />
                    <Prompt />
                </RainbowKitProvider>
            </WagmiConfig>

            {/* <TriviaNotification 
                title="FORUMS PERFECT FOR DISCUSSIONS"
                text="Notify and discuss with you community about all proposals at one place"
            /> */}
        </React.Fragment>
    );
};

export default App;
