import React from 'react';
import Skeleton from 'components/Skeleton/Skeleton';
import styles from '../../styles/skeleton/ExpectedEventsSkeleton.module.scss';

const ExpectedEventsSkeleton: React.FC = () => (
  <React.Fragment>
    <Skeleton.Block className={styles.block} />
    <Skeleton.Block className={styles.block} />
    <Skeleton.Block className={styles.block} />
  </React.Fragment>
);

export default ExpectedEventsSkeleton;
