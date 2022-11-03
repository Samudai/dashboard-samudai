import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import { getCells } from 'utils/calendar';
import styles from './styles/date-picker-calendar.module.scss';

interface DatePickerCalendarProps {
  selected: Dayjs | null;
  onChange: (date: Dayjs) => void;
}

const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const DatePickerCalendar: React.FC<DatePickerCalendarProps> = ({
  selected,
  onChange,
}) => {
  const [month, setMonth] = useState(selected || dayjs());
  const isCurrentMonth = dayjs().isSame(month, 'M');

  const handlePrevMonth = () => {
    if (!isCurrentMonth) {
      setMonth(month.subtract(1, 'M'));
    }
  };

  const handleNextMonth = () => {
    setMonth(month.add(1, 'M'));
  };

  return (
    <div className={styles.calendar} data-role="calendar">
      <header className={styles.calendarHead}>
        <NavButton type='button' onClick={handlePrevMonth} disabled={isCurrentMonth} />
        <p className={styles.calendarDate}>
          <strong>{month.format('MMM')}</strong> {month.format('YYYY')}
        </p>
        <NavButton type='button' onClick={handleNextMonth} variant="next" />
      </header>
      <ul className={styles.calendarBody}>
        <li className={styles.calendarRow} data-role="title">
          {weekDays.map((day) => (
            <span className={styles.calendarCell} key={day}>
              {day}
            </span>
          ))}
        </li>
        {getCells({ month, selected }).map((row, rowId) => (
          <li className={styles.calendarRow} key={rowId}>
            {row.map((cell, cellId) => (
              <span
                data-role="cell"
                className={styles.calendarCell}
                data-active={cell.detail.current_date}
                key={cellId}
                onClick={onChange.bind(null, cell.date)}
              >
                {cell.date.format('DD')}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DatePickerCalendar;
