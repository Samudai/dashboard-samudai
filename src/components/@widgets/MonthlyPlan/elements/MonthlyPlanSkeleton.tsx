import React from 'react';
import styles from './MonthlyPlanSkeleton.module.scss';

const MonthlyPlanSkeleton: React.FC = () => (
  <React.Fragment>
    <div className={`mountly-plan__info ${styles.root}`}>
      <span className={styles.status}></span>
      <ul className="mountly-plan__values">
        <li className={`mountly-plan__value orange ${styles.point}`}>
          <span className={styles.marker}></span>
          <span className={styles.title}></span>
          <span className={styles.value}></span>
        </li>
        <li className={`mountly-plan__value green ${styles.point}`}>
          <span className={styles.marker}></span>
          <span className={styles.title}></span>
          <span className={styles.value}></span>
        </li>
      </ul>
    </div>
    <div className={`mountly-plan__progress ${styles.root}`}>
      <div className="mountly-plan__progress-box">
        <span className={styles.progressbar}></span>
      </div>
    </div>
  </React.Fragment>
);

export default MonthlyPlanSkeleton;
