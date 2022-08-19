import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { IEvent } from 'types/Event';
import { getCells, getWeekNames } from 'utils/calendar';
import { groupByDay } from 'utils/sortByDate';
import './EventsSchedule.scss';

interface EventsScheduleProps {
  events: IEvent[];
  month: Dayjs;
}

function getActiveDays<T extends { date: string }>(month: Dayjs, items: T[]) {
  const days = new Set<number>();

  for (let { date } of items) {
    if (!month.isSame(dayjs(), 'M')) continue;
    days.add(dayjs(date).weekday());
  }

  return Array.from(days);
}

const EventsSchedule: React.FC<EventsScheduleProps> = ({ events, month }) => {
  const groupEvents = groupByDay(events, 'date', 'DESC');
  const activeDays = getActiveDays(month, groupEvents);
  const currentWeekDay = dayjs().weekday();

  return (
    <div className="events-schedule">
      <ul className="events-schedule__schedule">
        <li className="events-schedule__row --title">
          {getWeekNames().map((week) => (
            <div
              className={clsx(
                'events-schedule__week',
                currentWeekDay === week.day && '--today',
                activeDays.includes(week.day) && '--active'
              )}
              key={week.day}
            >
              <span>{week.name}</span>
            </div>
          ))}
        </li>
        {getCells({ month }).map((week, week_id) => (
          <li className="events-schedule__row" key={week_id}>
            {week.map((cell, cell_id) => {
              const evs = groupEvents.find(({ date }) =>
                dayjs(cell.date).isSame(date, 'D')
              );

              return (
                <div
                  className={clsx('events-schedule__cell', {
                    '--other': cell.detail.other_month,
                  })}
                  key={cell_id}
                >
                  <p className="events-schedule__day">{cell.date.format('D')}</p>
                  <div className="events-schedule__events">
                    {evs && (
                      <ul className="events-schedule__events-list">
                        {evs.items.slice(0, 3).map((item) => (
                          <li className="events-schedule__events-item" key={item.id}>
                            <span>{item.title}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventsSchedule;
