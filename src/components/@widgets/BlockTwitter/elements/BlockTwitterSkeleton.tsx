import React from 'react';
import styles from './BlockTwitterSkeleton.module.scss';

const BlockTwitterSkeleton: React.FC = () => (
  <React.Fragment>
      {Array.from({ length: 2 }).map((_, id) => (
        <li className={`block-twitter-item ${styles.root}`} key={id}>
          <div className="block-twitter-item__wrapper">
            <header className="block-twitter-item__header">
              <div className="block-twitter-item__img">
                <span className={styles.img}></span>
              </div>
              <div className="block-twitter-item__user">
                <h4 className="block-twitter-item__name">
                  <span className={styles.name}></span>
                </h4>
                <span className={styles.id}></span>
              </div>
              <div className="block-twitter-item__socials">
                <span className={styles.twitter}></span>
              </div>
            </header>
            <div className="block-twitter-item__content">
              <span className={styles.text}></span>
              <span className={styles.text}></span>
            </div>
            <span className={styles.date}></span>
            <div className="block-twitter-item__info">
              <div className="block-twitter-item__info-item block-twitter-item__info-item_comments">
                <span className={styles['info-item']}></span>
              </div>
              <div className="block-twitter-item__info-item block-twitter-item__info-item_shared">
                <span className={styles['info-item']}></span>
              </div>
              <div className="block-twitter-item__info-item block-twitter-item__info-item_likes">
                <span className={styles['info-item']}></span>
              </div>
            </div>
          </div>
        </li>
      ))}
  </React.Fragment>
);

export default BlockTwitterSkeleton;
