import React from 'react';
import moment from 'moment';
import { isFunction } from '../utils';

export const renderHeader = ({
  elementLabel,
  elementPrevBtn,
  elementNextBtn,
  currentMonth,
  setCurrentMonth,
  onChangeMonth,
}) => {
  const formattedDate = moment(currentMonth).format('MMM Y');

  const onPrev = () => {
    let prevMonth = moment(currentMonth).subtract(1, 'M')
    setCurrentMonth(prevMonth);

    if (isFunction(onChangeMonth)) {
      onChangeMonth(prevMonth);
    }
  };

  const onNext = () => {
    let nextMonth = moment(currentMonth).add(1, 'M');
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
