import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import UserInfo from './UserInfo/UserInfo';
import UserControls from './UserControls/UserControls';
import UserExtra from './UserExtra/UserExtra';
import UserSettings from './UserSettings/UserSettings';
import './UserProfile.scss';

const UserProfile = (props) => {
  const { data: user, isAuth } = useSelector(getUserState);

  return isAuth ? (
    <div className="user-profile">
      <div className="user-profile__wrapper">
        <div className="user-profile__info">
          <UserInfo user={user} />
        </div>
        <div className="user-profile__controls">
          <UserControls user={user} call feed />
        </div>
        <div className="user-profile__extra">
          <UserExtra user={user} />
        </div>
        <div className="user-profile__settings">
          <UserSettings user={user} />
        </div>
      </div>
    </div>
  ) : null;
};

export default UserProfile;
