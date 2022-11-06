import React, { useEffect, useRef, useState } from 'react';
import Input from '../Input/Input1';
import {
  TimeRangeProps,
  TimeRangeType,
  generateTimeRange,
  parseInputTime,
} from './generate-time';
import ClockIcon from 'ui/SVG/ClockIcon';
import styles from './time-picker.module.scss';

interface TimePickerProps extends TimeRangeProps {
  time: TimeRangeType;
  title?: string;
  placeholder?: string;
  onTimeChange?: (time: TimeRangeType) => void;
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
  const [intervalValue, setIntervalValue] = useState<IntervalType>('AM');
  const [timeValue, setTimeValue] = useState<TimeRangeType>(parseInputTime(time));
  const [activeTimePicker, setActiveTimePicker] = useState(false);

  console.log('PARSE TIME', time);

  useEffect(() => {
    if (timeValue && intervalValue && onTimeChange) {
      console.log('sdsd', timeValue + ' ' + intervalValue);
      onTimeChange(timeValue + ' ' + intervalValue);
    }
  }, [intervalValue, timeValue]);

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
        value={time !== null && time !== undefined ? time : undefined}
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
        style={{ color: 'white' }}
      />
      {activeTimePicker && (
        <div className={styles.timePicker}>
          <div className={styles.timePickerRow}>
            <ul className={styles.timePickerList}>
              {generateTimeRange({ from, to, step }).map((t) => (
                <li
                  className={styles.timePickerItem}
                  key={t}
                  data-active={t === timeValue}
                  onClick={() => setTimeValue(t)}
                >
                  {t}
                </li>
              ))}
            </ul>
            <ul className={styles.timePickerInterval}>
              {(['AM', 'PM'] as IntervalType[]).map((i) => (
                <li
                  className={styles.timePickerIntervalItem}
                  key={i}
                  data-active={i === intervalValue}
                  onClick={() => setIntervalValue(i)}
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
