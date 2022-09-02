import React from 'react';
import { TaskStatus } from 'root/@types/Project';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import ChartIcons from 'ui/SVG/chart';
import styles from '../styles/Progress.module.scss';

interface ProgressProps {
  statistic: ReturnType<typeof ProjectHelper.countStatusAll>;
}

const replaceName = (status: string) => {
  return (
    {
      [TaskStatus.NOT_STARTED]: 'To-Do',
      [TaskStatus.IN_WORK]: 'In Progress',
      [TaskStatus.REVIEW]: 'On Approval',
    }[status] || status
  );
};

const Progress: React.FC<ProgressProps> = ({ statistic }) => {
  const items = Object.entries(statistic);

  return (
    <div className={styles.root}>
      <ul className={styles.list}>
        {items.map(([projectName, count]) => (
           <li className={styles.item}  key={projectName}>
           <div className={styles.itemWrapper}>
             <div className={styles.itemContent}>
               <ChartIcons.FavoriteChart className={styles.itemIcon} />
               <p className={styles.itemInfo}>
                 <strong>{count}</strong>
                 <span>{replaceName(projectName)}</span>
               </p>
             </div>
           </div>
         </li>
        ))}
      </ul>
    </div>
  );
};

export default Progress;
