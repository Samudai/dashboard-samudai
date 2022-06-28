import React, { useState } from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import Calendar from './Calendar/Calendar';
import calendarData from '@/mockup/calendar';
import {
  CalendarArrows,
  CalendarLabel,
  CalendarTitle,
  CalendarCell,
} from './BlockCalendarElements';
import { getActiveWeek } from '@/scripts/utils';
import './BlockCalendar.scss';

const BlockCalendar = (props = {}) => {
  const {mini, className, ...restProps} = props;
  const [data, setData] = useState(calendarData);
  const [month, setMonth] = useState(new Date());

  let activeWeeks = getActiveWeek(data, month);

  return (
    <Block {...restProps} className={cn("block-calendar", {mini}, className)}>
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
      </Block.Header>
      <Calendar
        monthValue={month}
        onChangeMonth={setMonth}
        elementTitle={(titleProps) => <CalendarTitle {...titleProps} data={activeWeeks} />}
        elementCell={(cellProps) => <CalendarCell {...cellProps} data={data} setData={setData} />}
        elementPrevBtn={({ onPrev }) => <CalendarArrows onClick={onPrev} type="prev" />}
        elementNextBtn={({ onNext }) => <CalendarArrows onClick={onNext} type="next" />}
        elementLabel={CalendarLabel}
      />
    </Block>
  );
};

export default BlockCalendar;
