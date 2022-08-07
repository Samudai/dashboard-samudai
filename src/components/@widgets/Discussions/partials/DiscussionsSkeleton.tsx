import React from 'react';
import { Skeleton } from 'components';
import styles from './DiscussionsSkeleton.module.scss';

const DiscussionsSkeleton: React.FC = () => (
  <React.Fragment>
    {Array.from({ length: 7 }).map((_, id) => (
      <li className='discussions-item' key={id}>
        <Skeleton.Block className={styles.block} />
      </li>
    ))}
  </React.Fragment>
);

export default DiscussionsSkeleton;
