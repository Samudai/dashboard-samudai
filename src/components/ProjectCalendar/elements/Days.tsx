import React from 'react';
import { getBlocks } from '../utils/blocks';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import { getCells } from 'utils/calendar';
import ProjectBlock from './ProjectBlock';
import styles from '../styles/Days.module.scss';

interface DaysProps {
  projects: IProject[];
  month: Dayjs;
}

const Days: React.FC<DaysProps> = ({ projects, month }) => {
  const blocks = getBlocks(projects, month, { minCols: 2.8 });

  const cells = getCells({ month, onlyMonth: true }).flat();

  return (
    <React.Fragment>
      <li className={clsx(styles.row, styles.rowTitle)}>
        <ul className={styles.cellList}>
          <li className={clsx(styles.cell, styles.cellTitle)}></li>
          {cells.map((day, dayId) => (
            <li
              key={dayId}
              className={clsx(
                styles.cell,
                styles.cellTitle,
                day.detail.is_today && styles.cellToday
              )}
            >
              <p className={styles.title}>
                <strong>{day.date.format('DD')}</strong>
                <span>{day.date.format('ddd')}</span>
              </p>
            </li>
          ))}
        </ul>
      </li>
      {blocks.map((block) => (
        <li className={styles.row} key={block.project.id}>
          <ul className={styles.cellList}>
            <li className={styles.cell}></li>
            {cells.map((day, dayId) => (
              <li
                className={clsx(styles.cell, day.detail.is_today && styles.cellToday)}
                key={dayId}
              >
                {day.date.isSame(block.projectStart, 'D') && (
                  <ProjectBlock
                    cols={block.cols}
                    project={block.project}
                    members
                    percentage
                  />
                )}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </React.Fragment>
  );
};

export default Days;
