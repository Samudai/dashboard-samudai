import { useEffect, useState } from 'react';
import { useRef } from 'react';
import Input from '../Input/InputDatePicker';
import DatePickerCalendar from './date-picker-calendar';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import styles from './styles/date-picker.module.scss';

interface DatePickerProps {
  className?: string;
  value: Dayjs | null;
  placeholder?: string;
  onChange: (date: Dayjs | null) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({
  placeholder,
  value,
  className,
  onChange,
}) => {
  const [activeCalendar, setActiveCalendar] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const handleToggleCalendar = () => {
    setActiveCalendar(!activeCalendar);
  };

  const handleClickDate = (date: Dayjs) => {
    if (!date.isSame(value, 'D')) {
      onChange(date);
    }
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (rootRef.current && !e.composedPath().includes(rootRef.current)) {
      setActiveCalendar(false);
    }
  };

  const handleChangeDate = (date: Dayjs) => {
    onChange(date);
    setActiveCalendar(false);
  };

  useEffect(() => {
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [activeCalendar]);

  return (
    <div
      className={clsx(styles.root, activeCalendar && styles.rootActive, className)}
      ref={rootRef}
    >
      <Input
        value={value ? value.format('DD MMM YYYY') : ''}
        onChange={() => null}
        placeholder={placeholder}
        className={styles.input}
        controls={
          <>
            {!!value && (
              <button
                className={styles.inputBtn}
                style={{ color: '#52585e' }}
                onClick={() => onChange(null)}
                data-role="calendar-button"
                type="button"
              >
                X
              </button>
            )}
            <button
              className={styles.inputBtn}
              onClick={handleToggleCalendar}
              data-role="calendar-button"
              type="button"
            >
              <CalendarIcon />
            </button>
          </>
        }
        disabled
      />
      {activeCalendar && (
        <DatePickerCalendar selected={value} onChange={handleChangeDate} />
      )}
    </div>
  );
};

export default DatePicker;
