import PopupBox from '../components/PopupBox/PopupBox';
import { selectPopups, toggleDiscordRole } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import DiscordRolePopup from './DiscordRolePopup';
import './DiscordRole.scss';

const DiscordRole: React.FC = (props) => {
  const { discordRole } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleDiscordRole(false));
  };

  return (
    <PopupBox onClose={handleClose} className="discord-role__popup" active={discordRole}>
      <DiscordRolePopup />
    </PopupBox>
  );
};

export default DiscordRole;
