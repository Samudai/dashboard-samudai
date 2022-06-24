import React from 'react';
import * as dateFns from 'date-fns';

export const renderHeader = ({
  renderLabel,
  renderPrevBtn,
  renderNextBtn,
  currentMonth,
  setCurrentMonth,
}) => {
  const formattedDate = dateFns.format(currentMonth, 'MMM yyyy');

  const onPrev = () => {
    setCurrentMonth(dateFns.subMonths(currentMonth, 1));
  };

  const onNext = () => {
    setCurrentMonth(dateFns.addMonths(currentMonth, 1));
  };

  const prevBtn = (props) => {
    if (typeof renderPrevBtn === 'function') {
      return renderPrevBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-prev-btn" onClick={props.onPrev}>
        Prev
      </button>
    );
  };

  const nextBtn = (props) => {
    if (typeof renderNextBtn === 'function') {
      return renderNextBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-next-btn" onClick={props.onNext}>
        Next
      </button>
    );
  };

  const label = (props) => {
    if (typeof renderLabel === 'function') {
      return renderLabel(props);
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
