import Skeleton from 'components/Skeleton/Skeleton';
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
          <Skeleton.Avatar className={styles.img} />
        </div>
        <div className="recent-activity-item__content">
          <Skeleton.Text className={styles.text} />
          <Skeleton.Text className={styles.time} />
        </div>
      </li>
    ))}
  </React.Fragment>
);

export default ReactActivitySkeleton;
