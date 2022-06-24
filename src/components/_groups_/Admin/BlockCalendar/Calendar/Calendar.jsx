import React, { useState } from 'react';
import cn from 'classnames';
import { renderHeader } from './render/renderHeader';
import { renderDays } from './render/renderDays';
import { renderCells } from './render/renderCells';

const Calendar = ({
  className,
  value,
  renderLabel,
  renderPrevBtn,
  renderNextBtn,
  renderCell,
  hideOtherMonths,
}) => {
  let date = value || new Date();
  const [currentMonth, setCurrentMonth] = useState(date);
  const [selectedDate, setSelectedDate] = useState(date);

  return (
    <div className={cn('calendar', className)}>
      {renderHeader({
        renderLabel,
        renderPrevBtn,
        renderNextBtn,
        currentMonth,
        selectedDate,
        setCurrentMonth,
        setSelectedDate,
      })}
      {/* {renderDays({ currentMonth, selectedDate, setCurrentMonth, setSelectedDate })} */}
      {renderCells({
        hideOtherMonths,
        renderCell,
        currentMonth,
        selectedDate,
        setCurrentMonth,
        setSelectedDate,
      })}
    </div>
  );
};

export default Calendar;
