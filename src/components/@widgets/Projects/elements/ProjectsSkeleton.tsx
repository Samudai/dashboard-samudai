import React from 'react';
import styles from './ProjectsSkeleton.module.scss';

const ProjectsSkeleton: React.FC = () => (
  <React.Fragment>
    {Array.from({ length: 4 }).map((_, id) => (
      <li className={`projects-item ${styles.root}`} key={id}>
        <div className="projects-item__col projects-item__col_name">
          <span className={styles.icon}></span>
          <div className={styles.title}>
            <span className={styles.name}></span>
            <span className={styles.name}></span>
          </div>
        </div>
        <div className="projects-item__col projects-item__col_start-date">
          <span className={styles.time}></span>
        </div>
        <div className="projects-item__col projects-item__col_end-date">
          <span className={styles.time}></span>
        </div>
        <div className="projects-item__col projects-item__col_progress">
          <span className={styles.value}></span>
          <span className={styles.line}></span>
        </div>
      </li>
    ))}
  </React.Fragment>
);

export default ProjectsSkeleton;
