import React, { useState } from 'react';
import cn from 'classnames';
import { renderHeader } from './render/renderHeader';
import { renderBody } from './render/renderBody';

const Calendar = ({
  className,
  value,
  monthValue,
  elementLabel,
  elementPrevBtn,
  elementNextBtn,
  elementCell,
  elementTitle,
  onlyCurrentMonth,
  onChange,
  onChangeMonth,
}) => {
  let date = new Date();
  const [currentMonth, setCurrentMonth] = useState(monthValue || date);
  const [selectedDate, setSelectedDate] = useState(value || date);

  return (
    <div className={cn('calendar', className)}>
      {renderHeader({
        elementLabel,
        elementPrevBtn,
        elementNextBtn,
        currentMonth,
        selectedDate,
        setCurrentMonth,
        setSelectedDate,
        onChangeMonth
      })}
      {renderBody({
        onlyCurrentMonth,
        elementCell,
        elementTitle,
        currentMonth,
        selectedDate,
        setCurrentMonth,
        setSelectedDate,
        onChange
      })}
    </div>
  );
};

export default Calendar;
