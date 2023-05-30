import { useEffect, useState } from 'react';
import { useObjectState } from 'hooks/use-object-state';
import {
    OnboardingStarsAs,
    OnboardingStartas,
} from 'components/@pages/new-onboarding';
import Sprite from 'components/sprite';
import Input from 'ui/@form/Input/Input';
import css from './onboarding.module.scss';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { useNavigate } from 'react-router-dom';
import { changeTrailDashboard, selectGoTo } from 'store/features/Onboarding/slice';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import mixpanel from 'utils/mixpanel/mixpanelInit';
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
    const navigate = useNavigate();
    const goto = useTypedSelector(selectGoTo);

    const [typeOfMember] = useTypeOfMemberMutation();

    const changeStartAs = (startAs: OnboardingStarsAs) => {
        setState({ startAs });
    };

    const handleTrialClick = () => {
        dispatch(changeTrailDashboard({ trial_dashboard: true }));
        navigate('/dashboard/1');
    }

    const handleStartAs = async () => {
        if (!state.name) {
            return toast('Attention', 5000, 'Please enter your name', '')();
        }
        if (!state.startAs) {
            return toast('Attention', 5000, 'Please select type', '')();
        }
        try {
            await typeOfMember({
                linkId: getMemberId(),
                stepId: 'TYPE_OF_MEMBER',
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

            setTab('discord');
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    }

    useEffect(() => {
        if (goto && goto > 2) {
            setTab('discord')
            if (goto === 4) {
                setTrialCheck(true);
            }
        }
    }, [goto])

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
                                    onClick={handleStartAs}
                                >
                                    <span>I am all set!</span>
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
        </div>
    );
};

export default Onboarding;
