import React, { useState } from 'react';
import clsx from 'clsx';
import { renderHeader } from './render/renderHeader';
import { renderBody } from './render/renderBody';
import { CalendarProps } from './types';
import moment, { Moment } from 'moment';

const Calendar: React.FC<CalendarProps> = ({
  className,
  value,
  monthValue,
  elementLabel,
  elementPrevBtn,
  elementNextBtn,
  elementCell,
  elementTitle,
  onlyMonth = false,
  onChange,
  onChangeMonth,
}) => {
  let date = new Date();
  const [month, setMonth] = useState<Moment>(moment(monthValue || date));
  const [selected, setSelected] = useState<Moment>(moment(value || date));

  return (
    <div className={clsx('calendar', className)}>
      {renderHeader({
        elementLabel,
        elementPrevBtn,
        elementNextBtn,
        month,
        selected,
        setMonth,
        setSelected,
        onChangeMonth,
      })}
      {renderBody({
        onlyMonth,
        elementCell,
        elementTitle,
        month,
        selected,
        setMonth,
        setSelected,
        onChange,
      })}
    </div>
  );
};

export default Calendar;
