import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { changeDiscordData } from 'store/features/Onboarding/slice';
import { useCompleteTrialDashboardMutation } from 'store/services/Login/login';
import { useTypedDispatch } from 'hooks/useStore';
import Sprite from 'components/sprite';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { discordOAuth } from 'utils/urls';
import { getMemberId } from 'utils/utils';
import css from './onboarding.module.scss';

interface DiscordConnectButtonProps {
    isTrialComplete?: boolean;
    type?: 'default' | 'new';
}

const DiscordConnectButton: React.FC<DiscordConnectButtonProps> = ({
    isTrialComplete,
    type = 'default',
}) => {
    const dispatch = useTypedDispatch();
    const navigate = useNavigate();
    const memberType = localStorage.getItem('account_type');
    const memberId = getMemberId();

    const [completeTrial] = useCompleteTrialDashboardMutation();

    const handleClick = () => {
        mixpanel.track('connect_discord', {
            step: 'connect_apps',
            member_id: getMemberId(),
            type_of_member: localStorage.account_type,
            timestamp: new Date().toUTCString(),
        });
        const host = encodeURIComponent(window.location.origin + '/discord');
        window.open(discordOAuth(host));
    };

    useEffect(() => {
        function checkUserData() {
            const localData = localStorage.getItem('discord');
            if (!!localData && memberType) {
                const isContributor = memberType === 'contributor';
                if (!isTrialComplete) {
                    completeTrial({
                        linkId: getMemberId(),
                        stepId: 'TRIAL_DASHBOARD',
                    }).catch((err) => console.log(err));
                }
                localStorage.setItem('discord-connected', 'true');
                window.location.reload();
                window.location.href = `/signup`;
                // if (isContributor) {
                //     localStorage.setItem('discord-connected', 'true');
                //     window.location.reload();
                //     window.location.href = `/signup`;
                //     // setTimeout(() => {
                //     //     window.location.href = `/${memberId}/profile`;
                //     //     localStorage.removeItem('enablesType');
                //     // }, 3000);
                // } else {
                //     window.location.reload();
                //     window.location.href = `/signup`;
                // }
            }
        }
        window.addEventListener('storage', checkUserData);
        return () => {
            window.removeEventListener('storage', checkUserData);
        };
    }, [memberType]);

    useEffect(() => {
        function checkUserData() {
            const localData = localStorage.getItem('discordGuilds');
            dispatch(changeDiscordData({ discord: JSON.parse(localData!) }));
        }
        window.addEventListener('storage', checkUserData);
        return () => {
            window.removeEventListener('storage', checkUserData);
            localStorage.removeItem('discordGuilds');
        };
    }, []);

    return (
        <>
            {type === 'default' ? (
                <button
                    className={css.controls_discordBtn}
                    onClick={handleClick}
                    data-analytics-click="connect_discord_button"
                >
                    <Sprite url="/img/sprite.svg#inline-discord" />
                    <span>Connect Discord</span>
                </button>
            ) : (
                <button
                    className={css.controls_discordBtn_new}
                    onClick={handleClick}
                    data-analytics-click="connect_discord_button"
                >
                    <img src="/img/discord-connect.png" alt="discord-connect" />
                    <span>Connect</span>
                </button>
            )}
        </>
    );
};

export default DiscordConnectButton;
