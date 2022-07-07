import React from 'react';
import renderTitle from './renderTitle';
import { isFunction } from '../utils';
import { renderCells } from './renderCells';

export const renderBody = ({
  currentMonth,
  selectedDate,
  setSelectedDate,
  elementCell,
  elementTitle,
  onlyCurrentMonth,
  onChange,
}) => {
  const isRenderTItle = elementTitle !== false;

  const onClickDate = (date) => {
    setSelectedDate(date);

    if (isFunction(onChange)) {
      onChange(date);
    }
  };

  const titleElement = (props) => {
    if (isFunction(elementTitle)) {
      return elementTitle(props);
    }
    return <span>{props.name}</span>;
  };

  const cellElement = (props) => {
    const setCurrentDate = onClickDate.bind(null, props.date);

    if (isFunction(elementCell)) {
      return elementCell({ ...props, setCurrentDate });
    }
    return <button onClick={setCurrentDate}>{props.formattedDay}</button>;
  };

  return (
    <div className="calendar-body">
      {renderTitle({ titleElement, isRenderTItle })}
      {renderCells({ selectedDate, currentMonth, onlyCurrentMonth, cellElement })}
    </div>
  );
};
