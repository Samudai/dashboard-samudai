import React from 'react';
import cn from 'classnames';
import { getCells, getWeekNames } from '../utils';

export const renderCells = ({ currentMonth, selectedDate, setSelectedDate, renderCell, hideOtherMonths }) => {
  const dayClasess = ({ isCurrentDate, isOtherMonth }) => {
    return cn('calendar-cell calendar-cell-day', {
      'calendar-cell-disabled': isCurrentDate || isOtherMonth,
      'calendar-cell-current': isCurrentDate,
      'calendar-cell-other-month': isOtherMonth,
    });
  };

  const onClickDate = (date) => {
    setSelectedDate(date);
  };

  const cellElement = (props) => {
    const setCurrentDate = onClickDate.bind(null, props.date);

    if (typeof renderCell === 'function') {
      return renderCell({...props, setCurrentDate});
    }
    return <button onClick={setCurrentDate}>{props.formattedDay}</button>;
  };

  return (
    <div className="calendar-body">
      <div className="calendar-title">
        <ul className="calendar-row calendar-row-title">
          {getWeekNames().map((weekName) => (
            <li className="calendar-cell calendar-cell-title" key={weekName}>
              {weekName}
            </li>
          ))}
        </ul>
      </div>
      <div className="calendar-cells">
        {getCells(currentMonth, selectedDate).map((week, idx) => (
          <ul className="calendar-row" key={idx}>
            {week.map(({ date, isOtherMonth, isCurrentDate }) => (
              <li className={dayClasess({ isOtherMonth, isCurrentDate })} key={date}>
                {cellElement({
                  isOtherMonth, isCurrentDate,
                  date,
                  formattedDay: new Date(date).getDate(),
                })}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
