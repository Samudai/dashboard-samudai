import Skeleton from 'components/Skeleton/Skeleton';
import React from 'react';
import styles from '../../styles/skeleton/PortfolioSkeleton.module.scss';

const PortfolioSkeleton: React.FC = () => (
  <React.Fragment>
    {Array.from({ length: 6 }).map((_, id) => (
      <li className="portfolio-item" key={id}>
        <Skeleton.Block className={styles.item} />
      </li>
    ))}
  </React.Fragment>
);

export default PortfolioSkeleton;
