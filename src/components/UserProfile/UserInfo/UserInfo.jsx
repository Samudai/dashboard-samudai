import React from 'react';
import './UserInfo.scss';

const UserInfo = ({ user, call, feed }) => {
  return (
    <div className="user-info">
      <div className="user-info__image">
        <img src={user.img} alt="avatar" />
      </div>
      <h3 className="user-info__name">
        {user.firstName} {user.lastName.substr(0, 1)}
      </h3>
      <p className="user-info__location">
        <img src="./mockup/img/us.png" alt="us" />
        <span>{user.location}</span>
      </p>
      <p className="user-info__rating">
        <span>Rating</span>
        <strong>{user.rating}</strong>
      </p>
    </div>
  );
};

export default UserInfo;
