import dayjs from 'dayjs';
import React, { useState } from 'react';
import Rating from 'ui/Rating/Rating';
import UserInfo from 'ui/UserInfo/UserInfo';
import styles from './styles/ReviewsPopupItem.module.scss';

interface ReviewsPopupItemProps {
  content?: string;
  rating?: number;
  createdAt?: string;
  // ...rest props
}

const ReviewsPopupItem: React.FC<ReviewsPopupItemProps> = ({
  content,
  createdAt,
  rating,
}) => {
  const [visibleAllContent, setVisibleAllContent] = useState(false);

  return (
    <li className={styles.root}>
      <div className={styles.left}>
        <UserInfo
          data={{
            member_id: '123',
            username: 'Alena Williams',
            profile_picture: '/img/icons/user-1.png',
          }}
        />
      </div>
      <div className={styles.right}>
        <div className={styles.rightHead}>
          <Rating rate={rating || 0} className={styles.rating} />
          <p className={styles.date}>{dayjs(createdAt).format('DD MMM YYYY  h:mm A')}</p>
        </div>
        <p className={styles.name}>Alena Williams</p>
        <p className={styles.message}>
          {content}
        </p>
      </div>
    </li>
  );
};

export default ReviewsPopupItem;
