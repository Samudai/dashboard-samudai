import Skeleton from 'components/Skeleton/Skeleton';
import React from 'react';
import styles from './TransactionsSkeleton.module.scss';

const TransactionsSkeleton: React.FC = (props) => (
  <React.Fragment>
    {Array.from({ length: 5 }).map((_, id) => (
      <li className="notifications-transcation" key={id}>
        <div className="notifications-transcation__transaction">
          <Skeleton.Title className={styles.title} />
          <Skeleton.Text className={styles.id} />
        </div>
        <div className="notifications-transcation__sum">
          <Skeleton.Title className={styles.pay} />
        </div>
      </li>
    ))}
  </React.Fragment>
);

export default TransactionsSkeleton;
