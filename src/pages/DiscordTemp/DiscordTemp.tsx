import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useDiscordMutation, useCompleteTrialDashboardMutation } from 'store/services/Login/login';
import { discordRequest } from 'store/services/Login/model';
import { useTypedDispatch } from 'hooks/useStore';
import Loader from 'components/Loader/Loader';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/pipeline-form.module.scss';
import mixpanel from 'utils/mixpanel/mixpanelInit';

require('dotenv').config();

function DiscordTemp() {
    const [discordUpdate] = useDiscordMutation();
    const [completeTrial] = useCompleteTrialDashboardMutation();
    const navigate = useNavigate();
    const jwt = localStorage.getItem('jwt');
    const memberType = localStorage.getItem('account_type');
    const dispatch = useTypedDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    useEffect(() => {
        const code = searchParams.get('code');
        if (code) {
            const localData = localStorage.getItem('signUp');
            console.log('localData', localData);
            const payload = {
                code: code,
                memberId: getMemberId(),
                redirectUri: window.location.origin + '/discord',
                type_of_member: memberType,
            } as unknown as discordRequest;
            discordUpdate(payload)
                .unwrap()
                .then((res) => {
                    const storedData = localData
                        ? { ...JSON.parse(localData), discord: res?.data?.discord }
                        : navigate('/signup');
                    console.log(storedData);
                    localStorage.setItem('signUp', JSON.stringify(storedData));
                    if (localStorage.getItem('account_type') === 'admin') {
                        axios
                            .get(
                                `${
                                    process.env.REACT_APP_GATEWAY
                                }api/discord/get/guilds/${getMemberId()}`
                            )
                            .then((res) => {
                                console.log(res?.data?.data);
                                localStorage.setItem(
                                    'discordGuilds',
                                    JSON.stringify(res?.data?.data)
                                );
                                console.log(res);
                                localStorage.setItem('discordId', 'true');
                                localStorage.setItem('discord', 'true');
                                localStorage.setItem('signUp', JSON.stringify(storedData));
                                localStorage.setItem('jwt', jwt!);
                                window.opener = null;
                                // window.open('', '_self');
                                window.close();
                            })
                            .catch((err) => {
                                console.error(err);
                                toast('Failure', 10000, 'Failed to fetch guilds', 'error')();
                            });
                    } else {
                        console.log(res);
                        localStorage.setItem('discordId', 'true');
                        localStorage.setItem('discord', 'true');
                        localStorage.setItem('signUp', JSON.stringify(storedData));
                        localStorage.setItem('jwt', jwt!);
                        window.opener = null;
                        // window.open('', '_self');
                        window.close();
                        mixpanel.track('contributor_discord_connect', {
                            member_id: getMemberId(),
                            timestamp: new Date().toUTCString(),
                        });
                    }
                })
                .catch((err) => {
                    console.error(err);
                    toast(
                        'Failure',
                        10000,
                        'Failed to link discord, please close this tab and retry again',
                        ''
                    )();
                    console.log(err);
                    // setTimeout(() => {
                    //   window.opener = null;
                    //   window.open('', '_self');
                    //   window.close();
                    // }, 10000);
                });
        }
    }, []);
    return (
        <div className={styles.root}>
            <Loader />
        </div>
    );
}

export default DiscordTemp;
