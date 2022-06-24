import React from 'react';
import * as dateFns from 'date-fns';
import { isFunction } from '../utils';

export const renderHeader = ({
  elementLabel,
  elementPrevBtn,
  elementNextBtn,
  currentMonth,
  setCurrentMonth,
  onChangeMonth,
}) => {
  const formattedDate = dateFns.format(currentMonth, 'MMM yyyy');

  const onPrev = () => {
    let prevMonth = dateFns.subMonths(currentMonth, 1);
    setCurrentMonth(prevMonth);

    if (isFunction(onChangeMonth)) {
      onChangeMonth(prevMonth);
    }
  };

  const onNext = () => {
    let nextMonth = dateFns.addMonths(currentMonth, 1);
    setCurrentMonth(nextMonth);

    if (isFunction(onChangeMonth)) {
      onChangeMonth(nextMonth);
    }
  };

  const prevBtn = (props) => {
    if (isFunction(elementPrevBtn)) {
      return elementPrevBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-prev-btn" onClick={props.onPrev}>
        Prev
      </button>
    );
  };

  const nextBtn = (props) => {
    if (isFunction(elementNextBtn)) {
      return elementNextBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-next-btn" onClick={props.onNext}>
        Next
      </button>
    );
  };

  const label = (props) => {
    if (isFunction(elementLabel)) {
      return elementLabel(props);
    }
    return <p className="calendar-header-month-label">{props.formattedDate}</p>;
  };

  return (
    <header className="calendar-header">
      <div className="calendar-header-prev">{prevBtn({ onPrev })}</div>
      <div className="calendar-header-month">{label({ date: currentMonth, formattedDate })}</div>
      <div className="calendar-header-next">{nextBtn({ onNext })}</div>
    </header>
  );
};
