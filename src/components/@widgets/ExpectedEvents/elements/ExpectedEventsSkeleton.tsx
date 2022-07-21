import { SkeletonContainer } from 'components';
import styles from './ExpectedEventsSkeleton.module.scss';

const ExpectedEventsSkeleton: React.FC = () => (
  <SkeletonContainer className={styles.root}>
    <span></span>
    <span></span>
    <span></span>
  </SkeletonContainer>
);

export default ExpectedEventsSkeleton;
