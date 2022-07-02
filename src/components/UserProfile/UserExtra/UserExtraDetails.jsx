import React from 'react';
import moment from 'moment';

window.moment = moment

const UserExtraDetails = ({ createdAt, education, langs }) => {
  const date = moment(createdAt);
  const dateFormatted = date.format('DD/MM/Y');
  const dateFromNow = date.fromNow();

  return (
    <ul className="user-details__list">
      <li className="user-details__item">
        <div className="user-details__icon"></div>
        <div className="user-details__info">
          <h4></h4>
          <p>{dateFromNow}, on {dateFormatted}</p>
        </div>
      </li>
      <li className="user-details__item">
        <div className="user-details__icon"></div>
        <div className="user-details__info">
          <h4></h4>
          <p>{education}</p>
        </div>
      </li>
      <li className="user-details__item">
        <div className="user-details__icon"></div>
        <div className="user-details__info">
          <h4>Languages</h4>
          <p>{langs.join(", ")}</p>
        </div>
      </li>
    </ul>
  );
};

export default UserExtraDetails;
