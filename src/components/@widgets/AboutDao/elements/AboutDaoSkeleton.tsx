import React from 'react';
import styles from './AboutDaoSkeleton.module.scss';
import { Skeleton } from 'components'

const AdoutDaoSkeleton: React.FC = () => (
  <div className={styles.root}>
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
  </div>
);

export default AdoutDaoSkeleton;
