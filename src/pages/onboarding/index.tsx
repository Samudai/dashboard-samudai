import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactSelect, { components } from 'react-select';
import styles from 'root/components/@popups/ProjectCreate/ProjectCreate.module.scss';
import { selectStyles } from 'root/constants/selectStyles';
import {
    changeDiscordData,
    changeSlectedDiscord,
    selectDiscord,
    selectGoTo,
} from 'store/features/Onboarding/slice';
import {
    useCompleteBotAddedMutation,
    useLazyGetLatestDaoForMemberQuery,
    useOnboardingUpdateAdminMutation,
    useTypeOfMemberMutation,
} from 'store/services/Login/login';
import { useLazyGetDiscordGuildsQuery } from 'store/services/userProfile/userProfile';
import useLogin from 'hooks/useLogin';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Sprite from 'components/sprite';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { discordBot } from 'utils/urls';
import { getMemberId } from 'utils/utils';
import css from './onboarding.module.scss';
import { profileImages } from 'components/@popups/MessageCreate/constants';
import Sidebar from 'components/new-sidebar';
import Page1 from './pages/page1';
import Page2 from './pages/page2';
import Page3 from './pages/page3';

interface dropdown {
    value: string;
    label: string;
}

const Onboarding = () => {
    const [tab, setTab] = useState<'introduce' | 'discord' | 'connected' | 'bot'>('bot');
    const [discordSelected, setDiscordSelected] = useState<dropdown>({} as dropdown);

    let timer: ReturnType<typeof setTimeout>;
    const dispatch = useTypedDispatch();
    const navigate = useNavigate();
    const goto = useTypedSelector(selectGoTo);
    const discordData = useTypedSelector(selectDiscord);
    const { checkAuth } = useLogin();
    const member_type = localStorage.getItem('account_type');
    const isDiscordConnected = localStorage.getItem('discord-connected');

    const [typeOfMember] = useTypeOfMemberMutation();
    const [getDiscordGuilds] = useLazyGetDiscordGuildsQuery();
    const [daoData] = useLazyGetLatestDaoForMemberQuery();
    const [completeBotAdded] = useCompleteBotAddedMutation();
    const [onboardingUpdate] = useOnboardingUpdateAdminMutation();

    // const handleTrialClick = () => {
    //     const trialDao = process.env.REACT_APP_TRIAL_DAO_ID!;
    //     localStorage.setItem('daoid', trialDao);
    //     dispatch(changeTrailDashboard({ trial_dashboard: true }));
    //     localStorage.setItem('enablesType', 'trial');
    //     navigate(`/loading`);
    //     // setTimeout(() => {
    //     //     navigate(`/${trialDao}/dashboard/1`);
    //     //     localStorage.removeItem('enablesType');
    //     // }, 3000);
    // };

    const handleStartAs = async (type: 'contributor' | 'admin') => {
        try {
            await typeOfMember({
                linkId: getMemberId(),
                stepId: 'TYPE_OF_MEMBER',
                value: {
                    user: type,
                    profile_picture:
                        profileImages[Math.floor(Math.random() * profileImages.length)],
                },
            });

            localStorage.setItem('account_type', type);

            mixpanel.track('connect_wallet', {
                member_id: getMemberId(),
                wallet_address: localStorage.getItem('account'),
            });
            mixpanel.time_event('start-as');

            setTab('discord');
        } catch (err: any) {
            toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
        }
    };

    const fetchDiscordGuilds = async () => {
        await getDiscordGuilds(getMemberId())
            .unwrap()
            .then((res) => {
                if (res?.data) {
                    dispatch(changeDiscordData({ discord: res?.data }));
                }
            });
    };

    const handleBotAdd = async () => {
        localStorage.setItem('daoId', 'fetching data...');
        daoData(discordSelected.value)
            .unwrap()
            .then(async (res) => {
                console.log('res:', res.data);
                if (res?.data?.dao?.dao_id) {
                    clearTimeout(timer);
                    const daoid = res.data?.dao?.dao_id;
                    await completeBotAdded({
                        linkId: daoid,
                        stepId: 'BOT_ADDED',
                    })
                        .unwrap()
                        .then(() => {
                            onboardingUpdate({
                                daoId: daoid,
                                onboarding: true,
                                member_id: getMemberId(),
                                updated_by: getMemberId(),
                                memberOnboarded: false,
                            });
                        });
                    localStorage.setItem('daoId', daoid);
                    mixpanel.track('signup', {
                        member_id: getMemberId(),
                        dao_id: localStorage.getItem('daoId') || '',
                        account_type: 'admin',
                    });
                    localStorage.setItem('enablesType', 'dao');
                    navigate('/loading');
                    // setTimeout(() => {
                    //     navigate('/dashboard/1');
                    //     localStorage.removeItem('enablesType');
                    // }, 3000);
                } else {
                    timer = setTimeout(() => {
                        handleBotAdd();
                    }, 2000);
                }
            });
    };

    useEffect(() => {
        if (goto && goto === 3) {
            setTab('discord');
        } else if (goto && goto === 4) {
            setTab('discord');
        } else if (goto && goto === 5) {
            fetchDiscordGuilds();
            setTab('bot');
        }
    }, [goto]);

    useEffect(() => {
        if (isDiscordConnected) {
            setTab('connected');
            localStorage.removeItem('discord-connected');
        }
    }, []);

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <div className={css.root} data-analytics-page="onboarding">
            <div className={css.wrapper}>
                {/* <div className={css.logos}>
                    <img src="/img/graphic.png" alt="logo" />
                </div>

                <a className={css.home_link} href="/" target="_blank">
                    <img src={require('images/logo.png')} alt="logo" />

                    <Sprite url="/img/sprite.svg#samudai" />
                </a> */}

                <Sidebar hideDao />

                <div className={css.heading}>Welcome to Samudai!</div>

                <div className={css.content} data-analytics-parent="introduction">
                    {tab === 'introduce' && (
                        // <div className={css.content_first}>
                        //     <h1 className={css.title}>INTRODUCE YOURSELF</h1>
                        //     <div className={css.form}>
                        //         My name is{' '}
                        //         <Input
                        //             className={css.form_name}
                        //             value={state.name}
                        //             onChange={(ev) => setState({ name: ev.target.value })}
                        //             placeholder="enter your name"
                        //             data-analytics-click="name_input"
                        //         />
                        //         , I want to get onboarded as a
                        //         <OnboardingStartas
                        //             value={state.startAs}
                        //             onChange={(startAs) => changeStartAs(startAs)}
                        //         />
                        //         .
                        //     </div>
                        //     <div className={css.controls}>
                        //         <button
                        //             className={css.controls_discordBtn}
                        //             onClick={handleStartAs}
                        //             data-analytics-click="all_set_button"
                        //         >
                        //             <span>I am all set!</span>
                        //         </button>
                        //     </div>
                        // </div>
                        <Page1 callback={handleStartAs} />
                    )}

                    {tab === 'discord' && (
                        // <div className={css.content_second}>
                        //     <h1 className={css.title}>CONNECT DISCORD</h1>
                        //     <p className={css.text}>Get your DAO onboarded to Samudai.</p>

                        //     <div className={css.controls}>
                        //         <DiscordConnectButton />

                        //         {!trialCheck && (
                        //             <button
                        //                 className={css.controls_tryBtn}
                        //                 onClick={handleTrialClick}
                        //                 disabled={trialCheck}
                        //                 data-analytics-click="trial_button"
                        //             >
                        //                 <span>I want to try</span>
                        //             </button>
                        //         )}
                        //     </div>
                        // </div>
                        <Page2
                            type={member_type === 'admin' ? 'admin' : 'contributor'}
                            callback={() => setTab('introduce')}
                        />
                    )}

                    {tab === 'connected' && <Page3 callback={() => setTab('bot')} />}

                    {tab === 'bot' && (
                        <div className={css.content_third}>
                            <div className={css.subTitle}>DISCORD CONNECTED SUCCESSFULLY</div>
                            <h1 className={css.title}>CONNECT DISCORD</h1>

                            <ReactSelect
                                value={discordSelected}
                                classNamePrefix="rs"
                                isSearchable={false}
                                options={discordData.guildsInfo}
                                onChange={(e: any) => {
                                    dispatch(
                                        changeSlectedDiscord({
                                            selectedDiscord: discordData.memberGuilds[e?.value],
                                        })
                                    );
                                    setDiscordSelected(e);
                                }}
                                styles={{
                                    ...selectStyles,
                                    valueContainer: (base, state) => ({
                                        ...base,
                                        ...selectStyles.valueContainer?.(base, state),
                                        marginRight: 'auto',
                                        paddingLeft: 8,
                                        minWidth: '350px',
                                    }),
                                }}
                                className={css.select}
                                formatOptionLabel={({ value, label }) => (
                                    <p style={{ color: 'white' }} className={styles.selectValue}>
                                        {label}
                                    </p>
                                )}
                                components={{
                                    Control: ({ children, ...props }) => (
                                        <components.Control {...props}>
                                            {children}
                                        </components.Control>
                                    ),
                                }}
                            />

                            <div className={css.hintMessage}>
                                Add Samudai bot to your selected server. This is required to fetch
                                your community activities and give you a wholesome experience on
                                Samudai
                            </div>

                            <div className={css.controls}>
                                <button
                                    className={css.controls_discordBtn}
                                    onClick={() => {
                                        const host = encodeURIComponent(
                                            window.location.origin + '/bot'
                                        );
                                        window.open(
                                            discordBot(host, discordSelected.value),
                                            '_blank'
                                        );
                                        localStorage.setItem('daoId', 'fetching data...');
                                        setTimeout(() => {
                                            handleBotAdd();
                                        }, 10000);
                                    }}
                                    data-analytics-click="add_samudai_bot_button"
                                >
                                    <Sprite url="/img/sprite.svg#inline-discord" />
                                    <span>Add Samudai Bot</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
