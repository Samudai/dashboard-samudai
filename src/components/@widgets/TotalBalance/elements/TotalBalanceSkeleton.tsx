import React from 'react';
import styles from './TotalBalanceSkeleton.module.scss';

const TotalBalanceSkeleton: React.FC = () => (
  <React.Fragment>
    <div className="total-balance__sum">
      <h2 className="total-balance__sum-token">
        <span className={styles.token}></span>
      </h2>
      <h3 className="total-balance__sum-dollar">
        <span className={styles.sum}></span>
      </h3>
    </div>
    <span className={styles.currency}></span>
  </React.Fragment>
);

export default TotalBalanceSkeleton;
