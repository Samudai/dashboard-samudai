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
  const [month, setMonth] = useState(monthValue || date);
  const [selected, setSelected] = useState(value || date);

  return (
    <div className={cn('calendar', className)}>
      {renderHeader({
        elementLabel,
        elementPrevBtn,
        elementNextBtn,
        month,
        selected,
        setMonth,
        setSelected,
        onChangeMonth
      })}
      {renderBody({
        onlyCurrentMonth,
        elementCell,
        elementTitle,
        month,
        selected,
        setMonth,
        setSelected,
        onChange
      })}
    </div>
  );
};

export default Calendar;
