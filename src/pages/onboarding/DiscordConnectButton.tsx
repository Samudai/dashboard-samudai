import { useEffect } from 'react';
import css from './onboarding.module.scss';
import Sprite from 'components/sprite';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { discordOAuth } from 'utils/urls';
import { getMemberId } from 'utils/utils';
import { changeDiscordData } from 'store/features/Onboarding/slice';
import { useTypedDispatch } from 'hooks/useStore';
import { useNavigate } from 'react-router-dom';
import { changeUrl } from 'store/features/common/slice';

interface DiscordConnectButtonProps {}

const DiscordConnectButton: React.FC<DiscordConnectButtonProps> = (props) => {
  const dispatch = useTypedDispatch();
  const navigate = useNavigate();
  const memberType = localStorage.getItem('account_type');
  const memberId = getMemberId();

  useEffect(() => {
    function checkUserData() {
      const localData = localStorage.getItem('discord');
      if (!!localData && memberType) {
        const isContributor = memberType === 'contributor';
        dispatch(
          changeUrl({
            url: !isContributor ? '/dashboard/1' : `/${memberId}/profile`,
          })
        );
        navigate(!isContributor ? '/dashboard/1' : `/${memberId}/profile`);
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