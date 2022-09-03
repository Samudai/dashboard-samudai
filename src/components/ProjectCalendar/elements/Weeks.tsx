import React from 'react';
import { getQuarterCells } from '../utils/calendar';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import styles from '../styles/Weeks.module.scss';
import ProjectBlock from './ProjectBlock';

interface WeeksProps {
  projects: IProject[];
  month: Dayjs;
}

const Weeks: React.FC<WeeksProps> = ({ month, projects }) => {
  const blocks = projects;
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
      {blocks.map((project) => (
        <li className={styles.row} key={project.id}>
          {cells.map((month, monthId) => (
            <ul className={styles.month} key={monthId}>
              <li className={clsx(styles.cell, styles.cellMargin)}></li>
              {month.map((day, dayId) => (
                <li
                  className={clsx(styles.cell, day.detail.is_today && styles.cellToday)}
                  key={dayId}
                >
                  {day.date.isSame(project.created_at, 'M') && day.date.isSame(project.created_at, 'D') && (
                    <ProjectBlock 
                      cols={Math.max(dayjs(project.end_date).diff(project.created_at, 'd'), 5.6)}
                      project={project}
                      percentage
                      // In Work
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
