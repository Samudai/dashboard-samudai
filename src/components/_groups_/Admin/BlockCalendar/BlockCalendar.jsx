import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import Calendar from './Calendar/Calendar';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import calendarData from '@/mockup/calendar';
import * as dataFns from 'date-fns';
import './BlockCalendar.scss';

const CalendarCell = ({ date, formattedDay, data, isOtherMonth, ...props }) => {
  // if(isOtherMonth) {
  //   return <div className="block-calendar__day-btn"></div>
  // };

  let sameDate = data.find(d => dataFns.isSameDay(d.date, date));
  
  return (
    <button className={cn("block-calendar__day-btn", {active: sameDate})}>
      <span className="block-calendar__day-btn-day">{formattedDay}</span>
      {sameDate && (
        <span className="block-calendar__day-btn-meeting">{sameDate.meetings.length} meeting</span>
      )}
    </button>
  );
};

const CalendarArrows = ({ type, onClick }) => {
  return (
    <button
      className={`block-calendar__header-arrow block-calendar__header-arrow_${type}`}
      onClick={onClick}
    >
      <ArrowLeft />
    </button>
  );
};

const CalendarLabel = ({ date, formattedDate }) => {
  let formatArr = formattedDate.split(" ");

  return (
    <p className="block-calendar__header-label">
      <span>{formatArr[0]}</span>
      {formatArr[1]}
    </p>
  );
}

const BlockCalendar = ({}) => {
  return (
    <Block className="block-calendar">
      <Block.Header className="lock-calendar__header">
        <Block.Title>Calendar</Block.Title>
      </Block.Header>
      <Calendar
        renderCell={(cellProps) => <CalendarCell {...cellProps} data={calendarData} />}
        renderPrevBtn={({ onPrev }) => <CalendarArrows onClick={onPrev} type="prev" />}
        renderNextBtn={({ onNext }) => <CalendarArrows onClick={onNext} type="next" />}
        renderLabel={CalendarLabel}
      />
    </Block>
  );
};

export default BlockCalendar;
