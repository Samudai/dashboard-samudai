import React from 'react';

const RecentActivityItem = ({ idx, img, name, action, time, color }) => {
  return (
    <li className="recent-activity-item" key={idx}>
      <div className="recent-activity-item__point"></div>
      <div className="recent-activity-item__user">
        <img className="img-cover" src={img} alt="user" />
      </div>
      <div className="recent-activity-item__content">
        <p className="recent-activity-item__action">
          <strong style={{color}}>{name}</strong> {action}
        </p>
        <span className="recent-activity-item__time">{time}</span>
      </div>
    </li>
  );
};

export default RecentActivityItem;
