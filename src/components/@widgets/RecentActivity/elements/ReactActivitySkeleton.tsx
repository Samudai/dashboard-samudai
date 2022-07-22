import React from 'react';
import styles from './ReactActivitySkeleton.module.scss';

const ReactActivitySkeleton: React.FC = () => (
  <React.Fragment>
    {Array.from({ length: 4 }).map((_, id) => (
      <li className="recent-activity-item" key={id}>
        <div className={`recent-activity-item__point ${styles.point}`}>
          <span></span>
        </div>
        <div className="recent-activity-item__user">
          <span className={styles.img}></span>
        </div>
        <div className="recent-activity-item__content">
          <span className={styles.text}></span>
          <span className={styles.time}></span>
        </div>
      </li>
    ))}
  </React.Fragment>
);

export default ReactActivitySkeleton;
