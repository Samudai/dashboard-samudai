import React from 'react';
import moment from 'moment';
import {
  CalendarRenderHeaderProps,
  ElementButtonFnProps,
  ElementLabelFnProps,
} from '../types';

export const renderHeader: React.FC<CalendarRenderHeaderProps> = ({
  month,
  elementLabel,
  elementPrevBtn,
  elementNextBtn,
  setMonth,
  onChangeMonth,
}) => {
  const formattedDate = moment(month).format('MMM Y');

  const onPrev = () => {
    let prevMonth = moment(month).subtract(1, 'M');
    setMonth(prevMonth);
    if (onChangeMonth) {
      onChangeMonth(prevMonth);
    }
  };

  const onNext = () => {
    let nextMonth = moment(month).add(1, 'M');
    setMonth(nextMonth);
    if (onChangeMonth) {
      onChangeMonth(nextMonth);
    }
  };

  const prevBtn = (props: ElementButtonFnProps) => {
    if (elementPrevBtn) {
      return elementPrevBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-prev-btn" onClick={props.clickFn}>
        Prev
      </button>
    );
  };

  const nextBtn = (props: ElementButtonFnProps) => {
    if (elementNextBtn) {
      return elementNextBtn(props);
    }
    return (
      <button className="calendar-header-btn calendar-header-next-btn" onClick={props.clickFn}>
        Next
      </button>
    );
  };

  const label = (props: ElementLabelFnProps) => {
    if (elementLabel) {
      return elementLabel(props);
    }
    return <p className="calendar-header-month-label">{props.formattedDate}</p>;
  };

  return (
    <header className="calendar-header">
      <div className="calendar-header-prev">{prevBtn({ clickFn: onPrev })}</div>
      <div className="calendar-header-month">{label({ date: month, formattedDate })}</div>
      <div className="calendar-header-next">{nextBtn({ clickFn: onNext })}</div>
    </header>
  );
};
