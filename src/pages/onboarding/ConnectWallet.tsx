import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isActiveMark } from '../../components/editor/lib/utils/mark';
import { ethers } from 'ethers';
import { check } from 'prettier';
import { useAccount, useWalletClient } from 'wagmi';
import Web3Modal from 'web3modal';
import { changeDiscordData, changeGoTo } from 'store/features/Onboarding/slice';
import {
    changeAccount,
    changeJwt,
    changeProvider,
    changeUrl,
    changeWeb3ModalProvider,
} from 'store/features/common/slice';
import { useLoginMutation } from 'store/services/Login/login';
import { useTypedDispatch } from 'hooks/useStore';
import Sprite from 'components/sprite';
import { ceramicInit } from 'utils/ceramic/ceramic';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import { LoginComp, walletClientToSigner } from './utils';
import css from './onboarding.module.scss';
import EyeIcon from 'ui/SVG/EyeIcon';

const ConnectWallet: React.FC = () => {
    const { connector: activeConnector, isConnected } = useAccount();
    const { data: walletClient, isError, isLoading } = useWalletClient({ chainId: 1 });
    const dispatch = useTypedDispatch();
    const web3modal = new Web3Modal({ cacheProvider: true });
    const navigate = useNavigate();
    const inviteCode = localStorage.getItem('inviteCode');

    const [login] = useLoginMutation();

    const ConnectWalletHandler = async (provider: ethers.providers.Web3Provider) => {
        localStorage.removeItem('discord bot');
        try {
            const signer = provider.getSigner();
            const ceramic = await ceramicInit(signer);
            if (ceramic !== null) {
                const did = ceramic?.did?.id;
                const accounts = await signer.getAddress();
                if (ceramic.did?.id) {
                    dispatch(changeProvider({ provider: provider }));
                    dispatch(changeAccount({ account: accounts }));
                    login({
                        walletAddress: accounts,
                        chainId: 10,
                        member: {
                            did: did!,
                        },
                        inviteCode: !!inviteCode ? inviteCode : undefined,
                    })
                        .unwrap()
                        .then((res) => {
                            localStorage.setItem(
                                'signUp',
                                JSON.stringify({
                                    walletAddress: accounts,
                                    member_id: res?.data?.member?.member_id,
                                })
                            );
                            localStorage.setItem('account_type', res?.data?.member_type!);
                            localStorage.setItem('isOnboarded', !res?.data?.isOnboarded ? 'false' : 'true');
                            localStorage.setItem('access_token', Date.now().toString());
                            if (!res?.data?.isOnboarded) {
                                sessionStorage.setItem('new', JSON.stringify(res?.data?.member));
                                localStorage.removeItem('google calendar');
                                localStorage.removeItem('discord bot');
                                localStorage.removeItem('discordId');
                                localStorage.removeItem('discord');
                                localStorage.removeItem('github');
                                localStorage.removeItem('invitecode');
                                localStorage.removeItem('daomember');
                                sessionStorage.setItem(
                                    'apps',
                                    JSON.stringify(res?.data?.onboardingIntegration || [])
                                );
                                const discordGuilds = {
                                    guildsInfo: res?.data?.guildInfo || [],
                                    memberGuilds: res?.data?.memberGuilds || {},
                                };
                                dispatch(changeDiscordData({ discord: discordGuilds }));
                                dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
                                localStorage.setItem('jwt', `${res?.data?.jwt}`);
                                sessionStorage.setItem(
                                    'memberInfo',
                                    JSON.stringify(res?.data?.member)
                                );
                                if (res?.data?.goTo?.step! >= 2) {
                                    dispatch(changeGoTo({ goTo: res?.data?.goTo?.step }));
                                    navigate('/signup');
                                }
                            } else {
                                const isContributor = res?.data?.member_type === 'contributor';
                                dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
                                localStorage.setItem('jwt', `${res?.data?.jwt}`);
                                dispatch(
                                    changeUrl({
                                        url: !isContributor
                                            ? '/dashboard/1'
                                            : `/${getMemberId()}/profile`,
                                    })
                                );
                                navigate(
                                    !isContributor ? '/dashboard/1' : `/${getMemberId()}/profile`
                                );
                            }
                            mixpanel.time_event('signup');
                            mixpanel.time_event('connect_wallet');
                        })
                        .catch((err) => {
                            navigate(`/login`);
                            toast('Failure', 5000, err?.data?.message, '')();
                        });
                }
            }
        } catch (err) {
            console.error(err);
            navigate(`/login`);
        }
    };

    useEffect(() => {
        if (isConnected && walletClient) {
            console.log(isError, isLoading, walletClient);
            const provider = walletClient && walletClientToSigner(walletClient);
            console.log(provider);
            provider && ConnectWalletHandler(provider!);
        }
    }, [isConnected, walletClient]);

    return (
        <div className={css.root} data-analytics-page="connect_wallet_page">
            <div className={css.wrapper} data-analytics-parent="connect_wallet_parent">
                <div className={css.logos}>
                    <img src="/img/graphic.png" alt="logo" />
                </div>

                <a className={css.home_link} href="/" target="_blank">
                    <img src={require('images/logo.png')} alt="logo" />

                    <Sprite url="/img/sprite.svg#samudai" />
                </a>

                <div className={css.connect_modal}>
                    <div className={css.connect_title}>WALLET LOGIN</div>
                    <div className={css.connect_subtitle}>Glad you’re here!</div>
                    <LoginComp />
                    <div className={css.connect_message}>
                        <EyeIcon />
                        <span>We will never do anything without your approval.</span>
                    </div>
                    {/* <button className={css.connect_btn} onClick={ConnectWalletHandler}>
                        <img src="/img/onboarding/metamask.png" alt="icon" />
                        <span className={css.connect_text}>Login with Metamask</span>
                    </button> */}
                </div>
            </div>
        </div>
    );
};

export default ConnectWallet;
