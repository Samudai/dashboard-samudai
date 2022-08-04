import { useTypedSelector } from 'hooks/useStore';
import { selectPopups } from 'store/features/popup/popupSlice';
import { PopupBox } from '../components';
import DiscordRolePopup from './DiscordRolePopup';
import './DiscordRole.scss';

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