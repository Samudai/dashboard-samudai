import React from 'react';
import { Moment } from 'moment';
import renderTitle from './renderTitle';
import { isFunction } from '../utils';
import { renderCells } from './renderCells';
import { CalendarRenderBodyProps } from '../types';

export const renderBody: React.FC<CalendarRenderBodyProps> = ({
  month,
  setMonth,
  selected,
  setSelected,
  elementCell,
  elementTitle,
  onlyMonth,
  onChange,
}) => {
  const isRenderTitle = elementTitle !== false;

  const onClickDate = (date: Moment) => {
    setSelected(date);
    if (onChange) {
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
      {renderTitle({ titleElement, isRenderTitle })}
      {renderCells({ selected, month, onlyMonth, cellElement })}
    </div>
  );
};
