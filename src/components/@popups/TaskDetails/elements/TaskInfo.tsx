import { useState } from 'react';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import DatePicker from 'ui/@form/date-picker/date-picker';
import AwardIcon from 'ui/SVG/AwardIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import CopyIcon from 'ui/SVG/CopyIcon';
import { TaskStatus } from 'utils/types/Project';
import styles from '../styles/TaskInfo.module.scss';

interface TaskInfoProps {
  status: string;
  deadline: string | null;
  edit?: boolean;
  setDeadlineDate?: any;
  // category: string;
}

const TaskInfo: React.FC<TaskInfoProps> = ({
  deadline,
  status,
  edit,
  setDeadlineDate,
}) => {
  const [date, setDate] = useState<Dayjs | null>(!!deadline ? dayjs(deadline) : null);
  return (
    <ul className={styles.info}>
      <li className={styles.infoRow}>
        <div className={styles.infoCol}>
          <AwardIcon className={styles.infoIcon} data-clr-orange />
          <p className={styles.infoName}>Status</p>
        </div>
        <div className={styles.infoCol}>
          <p className={styles.infoValue} data-task="status">
            {status}
          </p>
        </div>
      </li>
      <li className={styles.infoRow}>
        <div className={styles.infoCol}>
          <ClockIcon className={styles.infoIcon} />
          <p className={styles.infoName}>Deadline</p>
        </div>
        <div className={styles.infoCol}>
          <p className={styles.infoValue} data-role="date-picker">
            {!edit ? (
              !!deadline ? (
                dayjs(deadline).format('MMM DD, YYYY')
              ) : (
                'No deadline'
              )
            ) : (
              <DatePicker
                value={date}
                onChange={(val) => {
                  setDate(val);
                  setDeadlineDate?.(val);
                }}
              />
            )}
          </p>
        </div>
      </li>
      <li className={styles.infoRow}>
        <div className={styles.infoCol}>
          <CopyIcon className={styles.infoIcon} />
          <p className={styles.infoName}>Category</p>
        </div>
        {/* <div className={styles.infoCol}>
          <p className={styles.infoValue}>{category}</p>
        </div> */}
      </li>
    </ul>
  );
};

export default TaskInfo;
