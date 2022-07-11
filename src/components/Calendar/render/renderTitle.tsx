import React from 'react';
import { getWeekNames } from '../utils';

const renderTitle = ({ titleElement, isRenderTitle }) => {
  return isRenderTitle ? (
    <div className="calendar-title">
      <ul className="calendar-row calendar-row-title">
        {getWeekNames().map((week) => (
          <li className="calendar-cell calendar-cell-title" key={week.day}>
            {titleElement(week)}
          </li>
        ))}
      </ul>
    </div>
  ) : null;
};

export default renderTitle;
