import React, { useState } from 'react';
import Cells from './elements/Cells';
import Label from './elements/Label';
import MeetingCalendarSkeleton from './elements/MeetingCalendarSkeleton';
import Title from './elements/Title';
import { CalendarProjects } from './utils/types';
import { getCurrentProjects, getCurrentWeeks } from './utils/utils';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import './styles/MeetingCalendar.scss';
import skeletonStyles from './styles/Skeleton.module.scss';

interface MeetingCalendarProps {
  data: any;
  month: dayjs.ConfigType;
  loading?: boolean;
  className?: string;
  onChangeMonth: (date: React.SetStateAction<dayjs.Dayjs>) => void;
}

const MeetingCalendar: React.FC<MeetingCalendarProps> = ({
  className,
  month,
  onChangeMonth,
  loading = false,
  data,
}) => {
  const [currentMonth, setCurrentMonth] = useState<dayjs.Dayjs>(dayjs());
  // console.log('calendar', data);
  const media = { '< 400': 'small' };
  const currentWeeks = getCurrentWeeks(currentMonth, data);
  const currentProjects = getCurrentProjects(currentMonth, data);
  // console.log('calendar', currentProjects);

  const onClickPrev = () => {
    const prevMonth = currentMonth.subtract(1, 'month');
    setCurrentMonth(prevMonth);
    if (onChangeMonth) {
      onChangeMonth(prevMonth);
    }
  };

  const onClickNext = () => {
    const nextMonth = currentMonth.add(1, 'month');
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
            <NavButton onClick={onClickNext} disabled={loading} variant="next" />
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
