import React, { useState } from 'react';
import Block from '@components/Block/Block';
import Calendar from './Calendar/Calendar';
import calendarData from '@/mockup/calendar';
import {
  CalendarArrows,
  CalendarLabel,
  CalendarTitle,
  CalendarCell,
} from './BlockCalendarElements';
import * as dateFns from 'date-fns';
import './BlockCalendar.scss';
import { getActiveWeek } from '@/scripts/utils';

const BlockCalendar = (props) => {
  const [data, setData] = useState(calendarData);
  const [month, setMonth] = useState(new Date());

  let activeWeeks = getActiveWeek(data, month);

  return (
    <Block className="block-calendar">
      <Block.Header className="lock-calendar__header">
        <Block.Title>Calendar</Block.Title>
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
