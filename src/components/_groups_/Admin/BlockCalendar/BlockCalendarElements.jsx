import React from 'react';
import cn from 'classnames';
import * as dataFns from 'date-fns';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import { getDayFromMonday, tryRandomInt } from '@/scripts/utils';
import PlusIcon from '@ui/SVG/PlusIcon';
import colors from '@/constants/color.json';

const titleColors = [
  colors.green,
  colors.yellow,
  colors.blue,
  colors.orange,
  colors.green,
  colors.lavender,
  colors.blue,
];

export const CalendarTitle = ({ day, name, data }) => {
  let isActive = data.includes(day);
  let color = titleColors[day];
  let isToday = getDayFromMonday(new Date()) === day;
  
  const getBackground = (bool) => bool ? { backgroundColor: color } : {};

  return (
    <div className={cn('block-calendar__title', { today: isToday })}>
      <span style={getBackground(isToday)} className="block-calendar__title-day">{name}</span>
      <span style={getBackground(isActive)} className="block-calendar__title-circle"></span>
    </div>
  );
};

export const CalendarCell = ({ date, formattedDay, data, setData, isOtherMonth, ...props }) => {
  let sameDate = data.find((d) => dataFns.isSameDay(d.date, date));
  const onClick = () => {
    if (sameDate) return null;

    setData([
      ...data,
      {
        date,
        meetings: [...Array.from({ length: tryRandomInt(1, 8) })],
      },
    ]);
  };

  return (
    <button className={cn('block-calendar__day-btn', { active: sameDate })} onClick={onClick}>
      <div className="block-calendar__day-btn-inner">
        <span className="block-calendar__day-btn-day">{formattedDay}</span>
        {sameDate && (
          <span className="block-calendar__day-btn-meeting">
            {sameDate.meetings.length} meeting
          </span>
        )}
        <PlusIcon className="block-calendar__day-btn-plus" />
      </div>
    </button>
  );
};

export const CalendarArrows = ({ type, onClick }) => {
  return (
    <button
      className={`block-calendar__header-arrow block-calendar__header-arrow_${type}`}
      onClick={onClick}
    >
      <ArrowLeft />
    </button>
  );
};

export const CalendarLabel = ({ date, formattedDate }) => {
  let formatArr = formattedDate.split(' ');

  return (
    <p className="block-calendar__header-label">
      <span>{formatArr[0]}</span>
      {formatArr[1]}
    </p>
  );
};
