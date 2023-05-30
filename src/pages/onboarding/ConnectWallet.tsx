import css from './onboarding.module.scss';
import Sprite from 'components/sprite';
import { useLoginMutation } from 'store/services/Login/login';
import { toast } from 'utils/toast';
import { useTypedDispatch } from 'hooks/useStore';
import { useNavigate } from 'react-router-dom';
import Web3Modal from 'web3modal';
import { changeAccount, changeJwt, changeProvider, changeUrl, changeWeb3ModalProvider } from 'store/features/common/slice';
import { ethers } from 'ethers';
import { changeDiscordData, changeGoTo } from 'store/features/Onboarding/slice';
import { getMemberId } from 'utils/utils';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { ceramicInit } from 'utils/ceramic/ceramic';

const ConnectWallet = () => {
    const dispatch = useTypedDispatch();
    const web3modal = new Web3Modal({ cacheProvider: true });
    const navigate = useNavigate();
    const inviteCode = localStorage.getItem('inviteCode');

    const [login] = useLoginMutation();
    
    const ConnectWalletHandler = async () => {
        localStorage.removeItem('discord bot');
        try {
            const web3Provider = await web3modal.connect();
            dispatch(changeWeb3ModalProvider({ web3ModalProvider: web3Provider }));
            const provider = new ethers.providers.Web3Provider(web3Provider);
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
                                sessionStorage.setItem('memberInfo', JSON.stringify(res?.data?.member));
                                if (res?.data?.goTo?.step! >= 2) {
                                    dispatch(changeGoTo({goTo: res?.data?.goTo?.step}))
                                    navigate('/signup');
                                }
                            } else {
                                const isContributor = res?.data?.member_type === 'contributor';
                                dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
                                localStorage.setItem('jwt', `${res?.data?.jwt}`);
                                dispatch(
                                    changeUrl({
                                        url: !isContributor ? '/dashboard/1' : `/${getMemberId()}/profile`,
                                    })
                                );
                                navigate(!isContributor ? '/dashboard/1' : `/${getMemberId()}/profile`);
                            }
                            mixpanel.time_event('signup');
                            mixpanel.time_event('connect_wallet');
                        })
                        .catch((err) => {
                            toast('Failure', 5000, err?.data?.message, '')();
                        });
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className={css.root}>
            <div className={css.wrapper}>
                <div className={css.logos}>
                    <img src="/img/graphic.png" alt="logo" />
                </div>

                <a className={css.home_link} href="/" target="_blank">
                    <img src={require('images/logo.png')} alt="logo" />

                    <Sprite url="/img/sprite.svg#samudai" />
                </a>

                <div className={css.connect_modal}>
                    <div className={css.connect_title}>
                        WALLET LOGIN
                    </div>
                    <div className={css.connect_subtitle}>
                        Glad you’re here!
                    </div>
                    <button className={css.connect_btn} onClick={ConnectWalletHandler}>
                        <img src='/img/onboarding/metamask.png' alt='icon' />
                        <span className={css.connect_text}>
                            Login with Metamask
                        </span>
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ConnectWallet;