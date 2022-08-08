import Skeleton from 'components/Skeleton/Skeleton';
import React from 'react';
import styles from './ExpectedEventsSkeleton.module.scss';

const ExpectedEventsSkeleton: React.FC = () => (
  <React.Fragment>
    <Skeleton.Block className={styles.block} />
    <Skeleton.Block className={styles.block} />
    <Skeleton.Block className={styles.block} />
  </React.Fragment>
);

export default ExpectedEventsSkeleton;
