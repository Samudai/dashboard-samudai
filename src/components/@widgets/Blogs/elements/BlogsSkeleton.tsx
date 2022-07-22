import React from 'react';
import styles from './BlogsSkeleton.module.scss';

const BlogsSkeleton: React.FC = (props) => (
  <React.Fragment>
    {Array.from({ length: 3 }).map((_, id) => (
      <li className="blogs-item" key={id}>
        <div className="blogs-item__anchor">
          <div className="blogs-item__img">
            <span className={styles.img}></span>
          </div>
          <span className={styles.title}></span>
          <span className={styles.text}></span>
          <span className={styles.text}></span>
        </div>
      </li>
    ))}
  </React.Fragment>
);
export default BlogsSkeleton;
