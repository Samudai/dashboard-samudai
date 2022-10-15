import { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import clsx from 'clsx';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import Radio from 'ui/@form/Radio/Radio';
import Magnifier from 'ui/SVG/Magnifier';
import { PopupShowProps } from '../types';
import './DiscordRole.scss';

const Roles = {
  Admin: 'admin',
  TrialAdmin: 'trial admin',
  Moderator: 'moderator',
  User: 'user',
};

const DiscordRole: React.FC<PopupShowProps> = ({ active, onClose }) => {
  const [search, setSearch] = useInput('');
  const [selectedRole, setSelectedRole] = useState<string>(Roles.Admin);

  const onChangeRole = (role: string) => {
    setSelectedRole(role);
  };
  return (
    <PopupBox onClose={onClose} className="discord-role__popup" active={active}>
      <Popup className="discord-role">
        <PopupTitle
          className="discord-role__title"
          icon="/img/icons/star.png"
          title="Select discord role"
        />
        <div className="discord-role__search">
          <Magnifier className="discord-role__magnifier" />
          <input
            type="text"
            className="discord-role__input"
            placeholder="Search Job"
            value={search}
            onChange={setSearch}
          />
        </div>
        <ul className="discord-role__role-list">
          {Object.values(Roles).map((role) => {
            const checked = role === selectedRole;

            return (
              <li
                className={clsx('discord-role__role-item', { checked })}
                key={role}
                onClick={onChangeRole.bind(null, role)}
              >
                <Radio checked={checked} value={role} />
                <p className="discord-role__role-name">{role}</p>
              </li>
            );
          })}
        </ul>
        <div className="discord-role__controls">
          <Button className="discord-role__btn discord-role__btn_cancel">
            <span>Cancel</span>
          </Button>
          <Button className="discord-role__btn discord-role__btn_apply">
            <span>Apply</span>
          </Button>
        </div>
      </Popup>
    </PopupBox>
  );
};

export default DiscordRole;
