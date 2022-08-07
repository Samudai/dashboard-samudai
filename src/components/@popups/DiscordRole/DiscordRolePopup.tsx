import React, { useState } from 'react';
import { toggleDiscordRole } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import Magnifier from 'ui/SVG/Magnifier';
import Radio from 'ui/Radio/Radio';
import clsx from 'clsx';
import Button from 'ui/Button/Button';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';

const Roles = {
  Admin: 'admin',
  TrialAdmin: 'trial admin',
  Moderator: 'moderator',
  User: 'user',
};

const DiscordRolePopup: React.FC = () => {
  const [search, setSearch] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>(Roles.Admin);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleDiscordRole(false));
  };

  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onChangeRole = (role: string) => {
    setSelectedRole(role);
  };

  return (
    <Popup className="discord-role" onClose={onClose}>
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
          onChange={onChangeSearch}
        />
      </div>
      <ul className="discord-role__role-list">
        {Object.values(Roles).map((role) => {
          const checked = role === selectedRole;

          return (
            <li
              className={clsx("discord-role__role-item", { checked })}
              key={role}
              onClick={onChangeRole.bind(null, role)}
            >
              <Radio 
                checked={checked}
                value={role}
              />
              <p className="discord-role__role-name">{role}</p>
            </li>
          )
        })}
      </ul>
      <div className="discord-role__controls">
        <Button
          className='discord-role__btn discord-role__btn_cancel'
        >
          <span>Cancel</span>
        </Button>
        <Button
          className='discord-role__btn discord-role__btn_apply'
        >
          <span>Apply</span>
        </Button>
      </div>
    </Popup>
  );
};

export default DiscordRolePopup;
