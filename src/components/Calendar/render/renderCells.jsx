import React from 'react';
import cn from 'classnames';
import { getCells } from '../utils';

export const renderCells = ({ currentMonth, selectedDate, onlyCurrentMonth, cellElement }) => {
  const dayClasess = ({ isCurrentDate, isOtherMonth }) => {
    return cn('calendar-cell calendar-cell-day', {
      'calendar-cell-disabled': isCurrentDate || isOtherMonth,
      'calendar-cell-current': isCurrentDate,
      'calendar-cell-other-month': isOtherMonth,
    });
  };

  return (
    <div className="calendar-cells">
      {getCells(currentMonth, selectedDate, onlyCurrentMonth).map((week, idx) => (
        <ul className="calendar-row" key={idx}>
          {week.map((weekProps) => (
            <li className={dayClasess(weekProps)} key={weekProps.date}>
              {cellElement({
                ...weekProps,
                date: weekProps.date,
                formattedDay: new Date(weekProps.date).getDate(),
              })}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
};
