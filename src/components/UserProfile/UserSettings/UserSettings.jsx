import React from 'react';
import { useDispatch } from 'react-redux';
import { userToggleJobs, userTogglePrivate } from '@/store/features/user/userSlice';
import cn from 'classnames';
import Switch from '@ui/Switch/Switch';
import './UserSettings.scss';

const UserSettings = ({ user = {} }) => {
  const { private: isPrivate, openForJobs } = user;
  const dispatch = useDispatch();

  const toggleJobs = () => {
    dispatch(userToggleJobs());
  };

  const togglePrivate = () => {
    dispatch(userTogglePrivate());
  };

  return (
    <ul className="user-settings">
      <li className={cn('user-settings__item', { active: openForJobs })}>
        <p className="user-settings__name">Open for Jobs</p>
        <Switch active={openForJobs} onClick={toggleJobs} />
      </li>
      <li className={cn('user-settings__item', { active: isPrivate })}>
        <p className="user-settings__name">Public View</p>
        <Switch active={isPrivate} onClick={togglePrivate} />
      </li>
    </ul>
  );
};

export default UserSettings;
