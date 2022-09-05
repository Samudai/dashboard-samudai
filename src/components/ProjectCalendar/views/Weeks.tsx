import React, { useRef } from 'react';
import Cell from '../elements/Cell';
import TitleCell from '../elements/TitleCell';
import { getBlocks } from '../utils/blocks';
import { getQuarterCells } from '../utils/calendar';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import styles from '../styles/Weeks.module.scss';
import { CalendarHandlerScroll } from '../ProjectCalendar';

interface WeeksProps {
  projects: IProject[];
  month: Dayjs;
  handleScroll: CalendarHandlerScroll;
}

const isSameDate = (date: Dayjs, project: IProject) => {
  return date.isSame(project.start_date, 'M') && date.isSame(project.start_date, 'd');
};

const Weeks: React.FC<WeeksProps> = ({ month, projects, handleScroll }) => {
  const blocks = getBlocks(projects, month, { type: 'week', minCols: 5.8 });
  const cells = getQuarterCells({ month });

  return (
    <React.Fragment>
      <li className={clsx(styles.row, styles.rowTitle)}>
        {cells.map((month, monthId) => (
          <ul className={clsx(styles.month, styles.monthTitle)} key={monthId}>
            <li className={clsx(styles.cell, styles.cellTitle, styles.cellMargin)}></li>
            {month.map((day, dayId) => (
              <TitleCell
                className={clsx(styles.cell, styles.cellTitle)}
                isToday={day.detail.is_today}
                key={dayId}
                scrollIntoView={handleScroll}
              >
                <div className={styles.titleContent}>
                  {dayId === 0 && (
                    <p className={styles.titleMonth}>{day.date.format('MMM')}</p>
                  )}
                  <div className={styles.titleLabel}>
                    <strong>{day.date.format('dd').slice(0, 1) + ' '}</strong>
                    <span>{day.date.format('DD')}</span>
                  </div>
                </div>
              </TitleCell>
            ))}
          </ul>
        ))}
      </li>
      {blocks.map((block) => (
        <li className={styles.row} key={block.project.id}>
          {cells.map((month, monthId) => (
            <ul className={styles.month} key={monthId}>
              <li className={clsx(styles.cell, styles.cellMargin)}></li>
              {month.map((day, dayId) => (
                <Cell
                  key={dayId}
                  block={block}
                  compare={isSameDate}
                  day={day}
                  className={styles.cell}
                />
              ))}
            </ul>
          ))}
        </li>
      ))}
    </React.Fragment>
  );
};

export default Weeks;
