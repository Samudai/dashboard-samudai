import { SkeletonContainer } from 'components';
import styles from './ProposalsSkeleton.module.scss';

const ProposalsSkeleton: React.FC = () => (
  <SkeletonContainer>
    <ul className="proposals__list">
      {Array.from({ length: 4 }).map((_, id) => (
        <li className="proposals-item" key={id}>
          <div className="proposals-item__col proposals-item__col-info">
            <span className={styles.img}></span>
            <div className={styles['title-container']}>
              <span className={styles.title}></span>
              <span className={`${styles.title} ${styles.subtitle}`}></span>
            </div>
          </div>
          <div className="proposals-item__col proposals-item__col-progress">
            <div className="proposals-item__progress proposals-item__progress_for">
              <span className={styles.line}></span>
              <span className={styles.text}></span>
            </div>
            <div className="proposals-item__progress proposals-item__progress_against">
              <span className={styles.line}></span>
              <span className={styles.text}></span>
            </div>
          </div>
          <div className="proposals-item__col proposals-item__col-status">
            <span className={styles.status}></span>
          </div>
        </li>
      ))}
    </ul>
  </SkeletonContainer>
);

export default ProposalsSkeleton;
