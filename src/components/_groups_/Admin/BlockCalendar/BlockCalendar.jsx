import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCalendar } from '@/store/widgetFeatures/calendar/calendarAsync';
import { clearCalendarData } from '@/store/widgetFeatures/calendar/calendarSlice';
import { getCalendarState } from '@/store/widgetFeatures/selectors';
import Block from '@components/Block/Block';
import Calendar from './Calendar/Calendar';
import {
  CalendarArrows,
  CalendarLabel,
  CalendarTitle,
  CalendarCell,
} from './BlockCalendarElements';
import { getActiveWeek } from '@/scripts/utils';
import './BlockCalendar.scss';

const BlockCalendar = (props = {}) => {
  const { data } = useSelector(getCalendarState);
  const dispatch = useDispatch();
  const [month, setMonth] = useState(new Date());

  const media = {
    '< 400': 'small',
  };

  let activeWeeks = getActiveWeek(data, month);

  useEffect(() => {
    dispatch(fetchCalendar());
    return () => dispatch(clearCalendarData());
  }, []);

  return (
    <Block {...props} media={media} className="block-calendar">
      <Block.Header className="block-calendar__header">
        <Block.Title className="block-calendar__header-title">Calendar</Block.Title>
      </Block.Header>
      <Calendar
        monthValue={month} 
        onChangeMonth={setMonth}
        elementTitle={(titleProps) => <CalendarTitle {...titleProps} data={activeWeeks} />}
        elementCell={(cellProps) => (
          <CalendarCell {...cellProps} data={data} />
        )}
        elementPrevBtn={({ onPrev }) => <CalendarArrows onClick={onPrev} type="prev" />}
        elementNextBtn={({ onNext }) => <CalendarArrows onClick={onNext} type="next" />}
        elementLabel={CalendarLabel}
      />
    </Block>
  );
};

export default BlockCalendar;
