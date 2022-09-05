import React from 'react';
import { getBlocks } from '../utils/blocks';
import { getQuarterCells } from '../utils/calendar';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import ProjectBlock from './ProjectBlock';
import styles from '../styles/Weeks.module.scss';

interface WeeksProps {
  projects: IProject[];
  month: Dayjs;
}

const isSameDate = (date: Dayjs, project: IProject) => {
  return date.isSame(project.start_date, 'M') && date.isSame(project.start_date, 'd');
}

const Weeks: React.FC<WeeksProps> = ({ month, projects }) => {
  const blocks = getBlocks(projects, month, { type: 'week', minCols: 5.8 });
  const cells = getQuarterCells({ month });

  return (
    <React.Fragment>
      <li className={clsx(styles.row, styles.rowTitle)}>
        {cells.map((month, monthId) => (
          <ul className={clsx(styles.month, styles.monthTitle)} key={monthId}>
            <li className={clsx(styles.cell, styles.cellTitle, styles.cellMargin)}></li>
            {month.map((day, dayId) => (
              <li
                className={clsx(
                  styles.cell,
                  styles.cellTitle,
                  day.detail.is_today && styles.cellToday
                )}
                key={dayId}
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
              </li>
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
                <li
                  className={clsx(styles.cell, day.detail.is_today && styles.cellToday)}
                  key={dayId}
                >
                  {isSameDate(day.date, block.project) && (
                      <ProjectBlock
                        cols={block.cols}
                        project={block.project}
                        percentage
                      />
                    )}
                </li>
              ))}
            </ul>
          ))}
        </li>
      ))}
    </React.Fragment>
  );
};

export default Weeks;
