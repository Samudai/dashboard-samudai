
import { useTypedSelector, useTypedDispatch } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/userSlice';
import { userToggleJobs, userTogglePrivate } from 'root/store/features/user/userSlice';
import clsx from 'clsx';
import Switch from 'ui/Switch/Switch';
import './UserSettings.scss';

const UserSettings: React.FC = () => {
  const user = useTypedSelector(selectUserData);
  const dispatch = useTypedDispatch();

  const toggleJobs = () => {
    dispatch(userToggleJobs());
  };

  const togglePrivate = () => {
    dispatch(userTogglePrivate());
  };

  return user ? (
    <ul className="user-settings">
      <li className={clsx('user-settings__item', { active: user.openForJobs })}>
        <p className="user-settings__name">Open for Jobs</p>
        <Switch active={user.openForJobs} onClick={toggleJobs} />
      </li>
      <li className={clsx('user-settings__item', { active: user.private })}>
        <p className="user-settings__name">Public View</p>
        <Switch active={user.private} onClick={togglePrivate} />
      </li>
    </ul>
  ) : null;
};

export default UserSettings;
