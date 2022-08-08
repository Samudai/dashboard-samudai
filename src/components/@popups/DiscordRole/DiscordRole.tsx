import { useTypedSelector } from 'hooks/useStore';
import { selectPopups } from 'store/features/popup/slice';
import DiscordRolePopup from './DiscordRolePopup';
import './DiscordRole.scss';
import PopupBox from '../components/PopupBox/PopupBox';

const DiscordRole: React.FC = (props) => {
  const { discordRole } = useTypedSelector(selectPopups);

  return (
    <PopupBox
      className='discord-role__popup'
      active={discordRole}
    >
      <DiscordRolePopup />
    </PopupBox>
  );
}

export default DiscordRole;