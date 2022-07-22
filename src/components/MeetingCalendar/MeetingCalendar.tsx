import React, { useState } from 'react';
import clsx from 'clsx';
import moment, { Moment, MomentInput } from 'moment';
import { CalendarProjects } from './types';
import Block from 'components/Block/Block';
import NavButton from 'ui/NavButton/NavButton';
import Label from './components/Label';
import Title from './components/Title';
import Cells from './components/Cells';
import { getCurrentProjects, getCurrentWeeks } from './components/utils';
import './MeetingCalendar.scss';

interface MeetingCalendarProps {
  data: CalendarProjects;
  month: MomentInput;
  className?: string;
  onChangeMonth: (date: React.SetStateAction<Moment>) => void;
}

const MeetingCalendar: React.FC<MeetingCalendarProps> = ({
  className,
  month,
  onChangeMonth,
  data = [],
}) => {
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());
  
  const media = { '< 400': 'small', };
  const currentWeeks = getCurrentWeeks(currentMonth, data);
  const currentProjects = getCurrentProjects(currentMonth, data);

  const onClickPrev = () => {
    const prevMonth = moment(currentMonth).subtract(1, 'month');
    setCurrentMonth(prevMonth);
    if(onChangeMonth) {
      onChangeMonth(prevMonth);
    }
  };

  const onClickNext = () => {
    const nextMonth = moment(currentMonth).add(1, 'month');
    setCurrentMonth(nextMonth);
    if(onChangeMonth) {
      onChangeMonth(nextMonth);
    }
  };

  return (
    <Block media={media} className={clsx('meeting-calendar', className)}>
      <header className="meeting-calendar__header">
        <NavButton onClick={onClickPrev} />
        <Label date={currentMonth} />
        <NavButton variant="next" onClick={onClickNext} />
      </header>
      <div className="meeting-calendar__body">
        <Title currentWeeks={currentWeeks} />
        <Cells currentProjects={currentProjects} date={currentMonth} />
      </div>
    </Block>
  );
};

export default MeetingCalendar;
