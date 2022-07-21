import { SkeletonContainer } from 'components';
import styles from './ReviewsSkeleton.module.scss';

const ReviewsSkeleton: React.FC = () => (
  <SkeletonContainer>
      <span className={styles.overall}></span>
      <div className="reviews__info">
        <span className={styles.number}></span>
        <span className={styles.rating}></span>
        <span className={styles.votes}></span>
      </div>
      <ul className="reviews__list">
        {Array.from({ length: 2 }).map((_, id) => (
          <li className="reviews-item" key={id}>
            <div className="reviews-item__user">
              <span className={styles.user}></span>
            </div>
            <div className="reviews-item__content">
              <span className={styles.name}></span>
              <span className={styles.rating}></span>
              <span className={styles.message}></span>
            </div>
          </li>
        ))}
      </ul>
  </SkeletonContainer>
);

export default ReviewsSkeleton;
