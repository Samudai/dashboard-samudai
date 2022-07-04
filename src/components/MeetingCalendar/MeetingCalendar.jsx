import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import Calendar from '@components/Calendar/Calendar';
import {
  CalendarArrows,
  CalendarLabel,
  CalendarTitle,
  CalendarCell,
} from './MeetingCalendarElements';
import { getActiveWeek } from '@/scripts/utils';
import './MeetingCalendar.scss';

const MeetingCalendar = ({ className, month, onChangeMonth, data = [] }) => {
  const media = {
    '< 400': 'small',
  };

  return (
    <Block media={media} className={cn("meeting-calendar", className)}>
      <Calendar
        monthValue={month}
        onChangeMonth={onChangeMonth}
        elementTitle={(titleProps) => (
          <CalendarTitle {...titleProps} data={getActiveWeek(data, month)} />
        )}
        elementCell={(cellProps) => <CalendarCell {...cellProps} data={data} />}
        elementPrevBtn={({ onPrev }) => <CalendarArrows onClick={onPrev} type="prev" />}
        elementNextBtn={({ onNext }) => <CalendarArrows onClick={onNext} type="next" />}
        elementLabel={CalendarLabel}
      />
    </Block>
  );
};

export default MeetingCalendar;
