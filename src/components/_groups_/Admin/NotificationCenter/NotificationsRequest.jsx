import React from 'react';

const NotificationsRequest = ({ idx, user = {}, text, timestamp }) => {
  return (
    <li className="notifications-request" key={idx}>
      <header className="notifications-request__header">
        <div className="notifications-request__user-img">
          <img className="img-cover" src={user.img} alt="img" />
        </div>
        <div className="notifications-request__user-data">
          <h4 className="notifications-request__user-name" style={{ color: user.color }}>
            {user.name}
          </h4>
          <p className="notifications-request__user-timestamp">{timestamp}</p>
        </div>
      </header>
      <p className="notifications-request__text">{text}</p>
      <div className="notifications-request__controls">
        <button className="notifications-request__btn">
          <span>Decline</span>
        </button>
        <button className="notifications-request__btn green">
          <span>Approve</span>
        </button>
      </div>
    </li>
  );
};

export default NotificationsRequest;
