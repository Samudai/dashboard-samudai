import React, { useEffect, useRef, useState } from 'react';
import Input from '../Input/Input1';
import { TimeRangeProps, generateTimeRange } from './generate-time';
import { Dayjs } from 'dayjs';
import ClockIcon from 'ui/SVG/ClockIcon';
import styles from './time-picker.module.scss';

interface TimePickerProps extends TimeRangeProps {
  time: Dayjs;
  title?: string;
  placeholder?: string;
  onTimeChange?: (time: Dayjs) => void;
}

type IntervalType = 'AM' | 'PM';

const TimePicker: React.FC<TimePickerProps> = ({
  from,
  to,
  step,
  time,
  placeholder,
  onTimeChange,
  title,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeTimePicker, setActiveTimePicker] = useState(false);
  const [intervalVal, setIntervalVal] = useState<'AM' | 'PM'>('AM');

  const handleTime = (t: Dayjs) => {
    let hour = t.get('h');

    if (intervalVal === 'AM' && hour > 12) {
      return t.set('h', hour % 12);
    }
    if (intervalVal === 'PM' && hour < 12) {
      return t.set('h', hour + 12);
    }

    return t;
  };

  const handleChange = (t: Dayjs) => {
    let hour = t.get('h');
    if (hour > 12 && intervalVal === 'AM') {
      setIntervalVal('PM');
    }
    if (hour < 12 && intervalVal === 'PM') {
      setIntervalVal('AM');
    }
    onTimeChange?.(t);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (rootRef.current && !e.composedPath().includes(rootRef.current)) {
      setActiveTimePicker(false);
    }
  };

  useEffect(() => {
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [activeTimePicker]);

  return (
    <div className={styles.root} ref={rootRef}>
      <Input
        title={title}
        value={handleTime(time).format('hh:mm A')}
        placeholder={placeholder}
        className={styles.input}
        disabled
        controls={
          <button
            className={styles.clockBtn}
            onClick={setActiveTimePicker.bind(null, !activeTimePicker)}
            type="button"
          >
            <ClockIcon />
          </button>
        }
      />
      {activeTimePicker && (
        <div className={styles.timePicker}>
          <div className={styles.timePickerRow}>
            <ul className={styles.timePickerList}>
              {generateTimeRange({ from, to, step }).map((t, id) => (
                <li
                  className={styles.timePickerItem}
                  key={id}
                  onClick={handleChange?.bind(null, t)}
                  data-active={t.isSame(time, 'h') && t.isSame(time, 'm')}
                >
                  {handleTime(t).format('hh:mm')}
                </li>
              ))}
            </ul>
            <ul className={styles.timePickerInterval}>
              {(['AM', 'PM'] as IntervalType[]).map((i) => (
                <li
                  className={styles.timePickerIntervalItem}
                  key={i}
                  onClick={setIntervalVal.bind(null, i)}
                  data-active={i === intervalVal}
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimePicker;
