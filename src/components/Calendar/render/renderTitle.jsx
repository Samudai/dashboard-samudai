import React from 'react';
import { getWeekNames } from '../utils';

const renderTitle = ({ titleElement }) => {
  return (
    <div className="calendar-title">
      <ul className="calendar-row calendar-row-title">
        {getWeekNames().map((week) => (
          <li className="calendar-cell calendar-cell-title" key={week.day}>
            {titleElement(week)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default renderTitle;
