import { useEffect } from 'react';
import css from './onboarding.module.scss';
import Sprite from 'components/sprite';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { discordOAuth } from 'utils/urls';
import { getMemberId } from 'utils/utils';
import { changeDiscordData, changeGoTo } from 'store/features/Onboarding/slice';
import { useTypedDispatch } from 'hooks/useStore';
import { useNavigate } from 'react-router-dom';
import { changeUrl } from 'store/features/common/slice';
import { toast } from 'utils/toast';
import { useCompleteTrialDashboardMutation } from 'store/services/Login/login';

interface DiscordConnectButtonProps {
  isTrialComplete?: boolean;
}

const DiscordConnectButton: React.FC<DiscordConnectButtonProps> = ({ isTrialComplete }) => {
  const dispatch = useTypedDispatch();
  const navigate = useNavigate();
  const memberType = localStorage.getItem('account_type');
  const memberId = getMemberId();

  const [completeTrial] = useCompleteTrialDashboardMutation();

  useEffect(() => {
    function checkUserData() {
      const localData = localStorage.getItem('discord');
      if (!!localData && memberType) {
        const isContributor = memberType === 'contributor';
        if (!isTrialComplete) {
          completeTrial({
            linkId: getMemberId(),
            stepId: 'TRIAL_DASHBOARD'
          }).catch((err) => console.log(err))
        }
        if (isContributor) {
          dispatch(changeUrl({ url: `/${memberId}/profile` }));
          navigate(`/${memberId}/profile`);
          toast(
            'Success',
            10000,
            'Initial onboarding successful. Please navigate to settings to complete your profile.',
            ''
          )();
        } else {
          dispatch(changeGoTo({ goTo: 5 }))
          navigate(`/signup`);
        }
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, [memberType, memberId]);

  useEffect(() => {
    function checkUserData() {
      let localData = localStorage.getItem('discordGuilds');
      dispatch(changeDiscordData({ discord: JSON.parse(localData!) }));
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
      localStorage.removeItem('discordGuilds');
    };
  }, []);

  return (
    <button
        className={css.controls_discordBtn}
        onClick={() => {
            mixpanel.track('connect_discord', {
                step: 'connect_apps',
                member_id: getMemberId(),
                type_of_member: localStorage.account_type,
                timestamp: new Date().toUTCString(),
            });
            const host = encodeURIComponent(window.location.origin + '/discord');
            window.open(discordOAuth(host));
        }}
    >
        <Sprite url="/img/sprite.svg#inline-discord" />
        <span>Connect Discord</span>
    </button>
  );
}

export default DiscordConnectButton;