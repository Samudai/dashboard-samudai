import React, { useState } from 'react';
import Cells from './elements/Cells/Cells';
import Label from './elements/Label/Label';
import MeetingCalendarSkeleton from './elements/Skeleton/MeetingCalendarSkeleton';
import Title from './elements/Title/Title';
import { getCurrentProjects, getCurrentWeeks } from './elements/utils';
import clsx from 'clsx';
import moment, { Moment, MomentInput } from 'moment';
import { Block, Skeleton } from 'components';
import NavButton from 'ui/NavButton/NavButton';
import { CalendarProjects } from './types';
import './MeetingCalendar.scss';
import skeletonStyles from './elements/Skeleton/MeetingCalendarSkeleton.module.scss';

interface MeetingCalendarProps {
  data: CalendarProjects;
  month: MomentInput;
  loading?: boolean;
  className?: string;
  onChangeMonth: (date: React.SetStateAction<Moment>) => void;
}

const MeetingCalendar: React.FC<MeetingCalendarProps> = ({
  className,
  month,
  onChangeMonth,
  loading = false,
  data = [],
}) => {
  const [currentMonth, setCurrentMonth] = useState<Moment>(moment());

  const media = { '< 400': 'small' };
  const currentWeeks = getCurrentWeeks(currentMonth, data);
  const currentProjects = getCurrentProjects(currentMonth, data);

  const onClickPrev = () => {
    const prevMonth = moment(currentMonth).subtract(1, 'month');
    setCurrentMonth(prevMonth);
    if (onChangeMonth) {
      onChangeMonth(prevMonth);
    }
  };

  const onClickNext = () => {
    const nextMonth = moment(currentMonth).add(1, 'month');
    setCurrentMonth(nextMonth);
    if (onChangeMonth) {
      onChangeMonth(nextMonth);
    }
  };

  return (
    <Block media={media} className={clsx('meeting-calendar', className)}>
      <Skeleton
        loading={loading}
        skeleton={<MeetingCalendarSkeleton />}
        afterStart={
          <header className="meeting-calendar__header">
            <NavButton onClick={onClickPrev} disabled={loading} />
            {loading ? (
              <Skeleton.Title className={skeletonStyles.title} />
            ) : (
              <Label date={currentMonth} />
            )}
            <NavButton
              onClick={onClickNext}
              disabled={loading}
              variant="next"
            />
          </header>
        }
      >
        <div className="meeting-calendar__body">
          <Title currentWeeks={currentWeeks} />
          <Cells currentProjects={currentProjects} date={currentMonth} />
        </div>
      </Skeleton>
    </Block>
  );
};

export default MeetingCalendar;
