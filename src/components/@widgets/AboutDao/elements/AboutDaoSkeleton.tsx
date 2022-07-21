import React from 'react';
import { SkeletonContainer } from 'components';
import styles from './AboutDaoSkeleton.module.scss';

const AdoutDaoSkeleton: React.FC = () => (
  <SkeletonContainer className={styles.root}>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </SkeletonContainer>
);

export default AdoutDaoSkeleton;
