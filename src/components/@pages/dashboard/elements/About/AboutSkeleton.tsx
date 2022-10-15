import React from 'react';
import Skeleton from 'components/Skeleton/Skeleton';
import styles from '../../styles/skeleton/AboutSkeleton.module.scss';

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
