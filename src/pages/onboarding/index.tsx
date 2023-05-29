import React, { useState } from 'react';
import { useObjectState } from 'hooks/use-object-state';
import {
    SurveyModal,
    OnboardingStarsAs,
    OnboardingStartas,
} from 'components/@pages/new-onboarding';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Sprite from 'components/sprite';
import Input from 'ui/@form/Input/Input';
import css from './onboarding.module.scss';
import { useTypedDispatch } from 'hooks/useStore';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation } from 'store/services/Login/login';
import Web3Modal from 'web3modal';
import { changeAccount, changeJwt, changeProvider, changeUrl, changeWeb3ModalProvider } from 'store/features/common/slice';
import { ethers } from 'ethers';
import { ceramicInit } from 'utils/ceramic/ceramic';
import { changeDiscordData, changeTrailDashboard } from 'store/features/Onboarding/slice';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import Button from 'ui/@buttons/Button/Button';
import { useTypeOfMemberMutation } from 'store/services/Login/login';
import DiscordConnectButton from './DiscordConnectButton';

interface Inputs {
    name: string;
    startAs: OnboardingStarsAs | null;
}

const Onboarding = () => {
    const [tab, setTab] = useState<'introduce' | 'discord'>('introduce');
    const [state, setState] = useObjectState<Inputs>({
        name: '',
        startAs: null,
    });
    const [trialCheck, setTrialCheck] = useState(false);

    const dispatch = useTypedDispatch();
    const web3modal = new Web3Modal({ cacheProvider: true });
    const navigate = useNavigate();
    const inviteCode = localStorage.getItem('inviteCode');

    const [login] = useLoginMutation();
    const [typeOfMember] = useTypeOfMemberMutation();

    const changeStartAs = (startAs: OnboardingStarsAs) => {
        setState({ startAs });
    };

    const handleTrialClick = () => {
        const isContributor = localStorage.getItem('account_type') === 'contributor';
        dispatch(changeTrailDashboard({ trial_dashboard: true }));
        navigate(!isContributor ? '/dashboard/1' : `/${getMemberId()}/profile`);
    }

    const ConnectWalletHandler = async (existing?: boolean) => {
        if (!existing && !state.name) {
            return toast('Attention', 5000, 'Please enter your name', '')();
        }
        if (!existing && !state.startAs) {
            return toast('Attention', 5000, 'Please select type', '')();
        }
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
                        existing,
                    })
                        .unwrap()
                        .then((res) => {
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
                                if (res?.data?.goTo?.step === 2) {
                                    localStorage.setItem(
                                        'signUp',
                                        JSON.stringify({
                                            walletAddress: accounts,
                                            member_id: res?.data?.member?.member_id,
                                        })
                                    );
                                    typeOfMember({
                                        linkId: res.data?.member.member_id!,
                                        stepId: 'type_of_member',
                                        value: {
                                            user: state.startAs === OnboardingStarsAs.Contributor
                                                ? 'contributor' : 'admin',
                                            name: state.name,
                                        },
                                    });

                                    mixpanel.track('connect_wallet', {
                                        member_id: getMemberId(),
                                        wallet_address: localStorage.getItem('account'),
                                    });
                                    mixpanel.time_event('start-as');
                                } else {
                                    const step = res?.data?.goTo?.step;
                                    localStorage.setItem(
                                        'signUp',
                                        JSON.stringify({
                                            walletAddress: accounts,
                                            member_id: res?.data?.member?.member_id || 'test',
                                        })
                                    );
                                    localStorage.setItem('account_type', res?.data?.member_type!);
                                    if (step === 3) {
                                        setTab('discord');
                                    } else if (step === 4) {
                                        setTrialCheck(true);
                                        setTab('discord');
                                    }
                                }
                            } else {
                                localStorage.setItem(
                                    'signUp',
                                    JSON.stringify({
                                        walletAddress: accounts,
                                        member_id: res?.data?.member?.member_id || 'test',
                                    })
                                );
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

                <div className={css.content}>
                    <h1 className={css.title}>
                        {tab === 'introduce' ? 'INTRODUCE YOURSELF' : 'CONNECT DISCORD'}
                    </h1>

                    {tab === 'introduce' && (
                        <div>
                            <div className={css.form}>
                                My name is{' '}
                                <Input
                                    className={css.form_name}
                                    value={state.name}
                                    onChange={(ev) => setState({ name: ev.target.value })}
                                    placeholder="enter your name"
                                />
                                , I want to get onboarded as a
                                <OnboardingStartas
                                    value={state.startAs}
                                    onChange={(startAs) => changeStartAs(startAs)}
                                />
                                .
                            </div>
                            <div className={css.controls}>
                                <button
                                    className={css.controls_discordBtn}
                                    onClick={() => ConnectWalletHandler()}
                                >
                                    <span>Sign Up</span>
                                </button>

                                <button
                                    className={css.controls_tryBtn}
                                    onClick={() => ConnectWalletHandler(true)}
                                >
                                    <span>Login</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {tab === 'discord' && (
                        <>
                            <p className={css.text}>Get your DAO onboarded to Samudai.</p>

                            <div className={css.controls}>
                                <DiscordConnectButton />

                                <button
                                    className={css.controls_tryBtn}
                                    onClick={handleTrialClick}
                                    disabled={trialCheck}
                                >
                                    <span>I want to try</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* <PopupBox 
                active 
                onClose={() => {}} 
                children={<SurveyModal />} 
            /> */}
        </div>
    );
};

export default Onboarding;
