import React from 'react';
import styles from './AboutDaoSkeleton.module.scss';
import Skeleton from 'components/Skeleton/Skeleton';

const AdoutDaoSkeleton: React.FC = () => (
  <div>
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
    <Skeleton.Text className={styles.text} />
  </div>
);

export default AdoutDaoSkeleton;
