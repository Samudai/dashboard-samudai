import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import Calendar from './Calendar/Calendar';
import {
  CalendarArrows,
  CalendarLabel,
  CalendarTitle,
  CalendarCell,
} from './BlockCalendarElements';
import { getActiveWeek } from '@/scripts/utils';
import { $get } from '@/http/$axios';
import './BlockCalendar.scss';

const BlockCalendar = (props = {}) => {
  const [month, setMonth] = useState(new Date());
  const [data, setData] = useState([]);

  const media = {
    '< 400': 'small',
  };

  let activeWeeks = getActiveWeek(data, month);

  const fetchData = async () => {
    const { data } = await $get('./mockup/calendar.json');
    setData(data);
  };

  useEffect(() => {
    fetchData();
  }, [month]);

  return (
    <Block {...props} media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
      </Block.Header>
      <Calendar
        monthValue={month}
        onChangeMonth={setMonth}
        elementTitle={(titleProps) => <CalendarTitle {...titleProps} data={activeWeeks} />}
        elementCell={(cellProps) => <CalendarCell {...cellProps} data={data} />}
        elementPrevBtn={({ onPrev }) => <CalendarArrows onClick={onPrev} type="prev" />}
        elementNextBtn={({ onNext }) => <CalendarArrows onClick={onNext} type="next" />}
        elementLabel={CalendarLabel}
      />
    </Block>
  );
};

export default BlockCalendar;
