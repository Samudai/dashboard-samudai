import { useEffect } from 'react';
import { trackCustomWallet } from '@intract/attribution';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { providers } from 'ethers';
import { useAccount, useConnect } from 'wagmi';
import { type WalletClient } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import css from './onboarding.module.scss';
import { usePrivy, useWallets, useLogin } from '@privy-io/react-auth';
import { useNavigate } from 'react-router-dom';
import { samudaiLogin } from 'utils/login/samudaiLogin';

export function walletClientToSigner(walletClient: WalletClient) {
    const { account, chain, transport } = walletClient;
    const network = {
        chainId: chain.id,
        name: chain.name,
        ensAddress: chain.contracts?.ensRegistry?.address,
    };
    const provider = new providers.Web3Provider(transport, network);
    trackCustomWallet(account.address);
    return provider;
}

export const PrivyLogin = () => {
    const navigate = useNavigate();
    const { user, ready, authenticated } = usePrivy();
    const { wallets } = useWallets();
    const { loginUtil } = samudaiLogin();

    const getUserDetails = async () => {
        const embeddedWallet = wallets.find((wallet) => wallet.walletClientType === 'privy');
        const embeddedWalletAddress = embeddedWallet?.address;
        const provider = await embeddedWallet?.getEthersProvider();
        const chainId = embeddedWallet?.chainId;
        const privyUserDetails = {
            userEmailAddress: user?.email?.address,
            userId: user?.id,
            walletAddress: embeddedWalletAddress,
            chainId: chainId,
            provider: provider,
        };
        console.log(privyUserDetails);
        return privyUserDetails;
    };

    const { login } = useLogin({
        onComplete: async (user, isNewUser, wasAlreadyAuthenticated) => {
            console.log(user, isNewUser, wasAlreadyAuthenticated);
            // const privyUserDetails = await getUserDetails();
            // const signer = privyUserDetails.provider?.getSigner();
            // const accounts = await signer?.getAddress();
            // console.log('Account', accounts);
            // loginUtil(accounts!, 10, user?.id);
            // console.log(user?.id);
            // console.log('LOGIN');
        },
        onError: (error) => {
            console.log('Error: ', error);
        },
    });

    const ConnectPrivyWalletHandler = async () => {
        try {
            if (ready && !authenticated) {
                login();
            } else {
                const privyUserDetails = await getUserDetails();
                const signer = privyUserDetails.provider?.getSigner();
                const accounts = await signer?.getAddress();
                console.log('ACCOUNTS', accounts);
                console.log('PRIVYEXISTING');
                loginUtil(accounts!, 10, privyUserDetails.userId!);
            }
        } catch (err) {
            console.error(err);
            navigate(`/login`);
        }
    };
    useEffect(() => {
        if (!authenticated || !wallets.length) return;
        (async () => {
            await ConnectPrivyWalletHandler();
        })();
    }, [wallets]);
    if (!ready) {
        return null;
    }
    return (
        <div>
            <button
                className={css.connect_privy}
                onClick={!authenticated ? login : ConnectPrivyWalletHandler}
            >
                Connect with your Email
            </button>
        </div>
    );
};

export const LoginComp = () => {
    const { connector: activeConnector, isConnected } = useAccount();
    const { connect, connectors, error, isLoading, pendingConnector } = useConnect({
        chainId: mainnet.id,
    });

    useEffect(() => {
        console.log('activeConnector', activeConnector);
        console.log('isConnected', isConnected);
        console.log('connectors', connectors);
        console.log('error', error);
        console.log('isLoading', isLoading);
        console.log('pendingConnector', pendingConnector);
    }, [isConnected]);

    return (
        <>
            <ConnectButton.Custom>
                {({
                    account,
                    chain,
                    openAccountModal,
                    openChainModal,
                    openConnectModal,
                    authenticationStatus,
                    mounted,
                }) => {
                    // Note: If your app doesn't use authentication, you
                    // can remove all 'authenticationStatus' checks
                    const ready = mounted && authenticationStatus !== 'loading';
                    const connected =
                        ready &&
                        account &&
                        chain &&
                        (!authenticationStatus || authenticationStatus === 'authenticated');

                    return (
                        <div
                            {...(!ready && {
                                'aria-hidden': true,
                                style: {
                                    opacity: 0,
                                    pointerEvents: 'none',
                                    userSelect: 'none',
                                },
                            })}
                        >
                            {(() => {
                                if (!connected) {
                                    return (
                                        <button
                                            className={css.connect_btn}
                                            onClick={openConnectModal}
                                            data-analytics-click="connect_web3_button"
                                        >
                                            <img
                                                className={css.connect_btn_img}
                                                src="/img/onboarding/wallet-connect.png"
                                                alt="icon"
                                            />
                                        </button>
                                    );
                                }

                                if (chain.unsupported) {
                                    return (
                                        <button
                                            className={css.connect_btn}
                                            onClick={openChainModal}
                                        >
                                            <img src="/img/onboarding/metamask.png" alt="icon" />
                                            <span className={css.connect_text}>Wrong Network</span>
                                        </button>
                                    );
                                }

                                return (
                                    <div style={{ display: 'flex', gap: 12 }}>
                                        <button
                                            className={css.connect_btn}
                                            onClick={openAccountModal}
                                            data-analytics-click="connected_web3_button"
                                        >
                                            <img src="/img/onboarding/metamask.png" alt="icon" />
                                            <span className={css.connect_text}>
                                                Connected to {account.displayName}
                                            </span>
                                        </button>
                                    </div>
                                );
                            })()}
                        </div>
                    );
                }}
            </ConnectButton.Custom>
        </>
    );
};
