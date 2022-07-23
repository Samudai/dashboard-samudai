import { FC } from 'react';
import { titleDays } from '../utils';
import moment from 'moment';
import clsx from 'clsx';
import './Title.scss';

interface CalendarMeetingTitleProps {
  currentWeeks: number[];
}

const Title: FC<CalendarMeetingTitleProps> = ({ currentWeeks }) => {
  const todayId = moment().weekday();
  return (
    <div className="meeting-calendar__row meeting-calendar__row_title">
      {titleDays.map((day) => (
        <div className="meeting-calendar__cell" key={day.id}>
          <div
            className={clsx('meeting-calendar__title', {
              today: todayId === day.id,
              active: currentWeeks.includes(day.id),
            })}
          >
            <span className="meeting-calendar__title-day">{day.name}</span>
            <span className="meeting-calendar__title-circle"></span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Title;
