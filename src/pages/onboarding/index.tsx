import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { changeDiscordData, selectGoTo } from 'store/features/Onboarding/slice';
import {
    useCompleteBotAddedMutation,
    useLazyGetLatestDaoForMemberQuery,
    useOnboardingUpdateAdminMutation,
    useTypeOfMemberMutation,
} from 'store/services/Login/login';
import { useLazyGetDiscordGuildsQuery } from 'store/services/userProfile/userProfile';
import useLogin from 'hooks/useLogin';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import css from './onboarding.module.scss';
import Sidebar from 'components/new-sidebar';
import Page1 from './pages/page1';
import Page2 from './pages/page2';
import Page3 from './pages/page3';
import Page4 from './pages/page4';
import clsx from 'clsx';

export interface dropdown {
    value: string;
    label: string;
}

const Onboarding = () => {
    const [tab, setTab] = useState<'introduce' | 'discord' | 'connected' | 'bot'>('introduce');
    const [discordSelected, setDiscordSelected] = useState<dropdown>({} as dropdown);

    let timer: ReturnType<typeof setTimeout>;
    const dispatch = useTypedDispatch();
    const navigate = useNavigate();
    const goto = useTypedSelector(selectGoTo);
    const { checkAuth } = useLogin();
    const member_type = localStorage.getItem('account_type');
    const [searchParams, setSearchParams] = useSearchParams();

    const [typeOfMember] = useTypeOfMemberMutation();
    const [getDiscordGuilds] = useLazyGetDiscordGuildsQuery();
    const [daoData] = useLazyGetLatestDaoForMemberQuery();
    const [completeBotAdded] = useCompleteBotAddedMutation();
    const [onboardingUpdate] = useOnboardingUpdateAdminMutation();

    const handleStartAs = async (type: 'contributor' | 'admin') => {
        try {
            await typeOfMember({
                linkId: getMemberId(),
                stepId: 'TYPE_OF_MEMBER',
                value: {
                    user: type,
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
            setTab('connected');
        } else if (goto && goto === 5) {
            fetchDiscordGuilds();
            setTab('bot');
        }
    }, [goto]);

    useEffect(() => {
        checkAuth();
    }, []);

    useEffect(() => {
        const source = searchParams.get('s');
        const semail = searchParams.get('e');
        source === 'email' && semail ? localStorage.setItem('semail', semail) : null;
    }, []);

    return (
        <div className={css.root} data-analytics-page="onboarding">
            <div className={css.wrapper}>
                <Sidebar hideDao />

                <div className={css.heading}>Welcome to Samudai!</div>

                <div
                    className={clsx(css.content, 'orange-scrollbar')}
                    data-analytics-parent="introduction"
                >
                    {tab === 'introduce' && <Page1 callback={handleStartAs} />}

                    {tab === 'discord' && (
                        <Page2
                            type={member_type === 'admin' ? 'admin' : 'contributor'}
                            callback={() => setTab('introduce')}
                        />
                    )}

                    {tab === 'connected' && <Page3 callback={() => setTab('bot')} />}

                    {tab === 'bot' && (
                        <Page4
                            callback={handleBotAdd}
                            discordSelected={discordSelected}
                            setDiscordSelected={setDiscordSelected}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
