import { NavLink } from 'react-router-dom';
import Rating from 'ui/Rating/Rating';
import { cutText } from 'utils/format';
import styles from '../../styles/Reviews.module.scss';

const ReviewsItem: React.FC<any> = ({
  id,
  img,
  name,
  member_id,
  rating,
  content,
  member,
}) => {
  return (
    <li className={styles.reviewsItem} key={id}>
      <div className={styles.reviewsItemUser}>
        {/* <NavLink to={'#' + id}> */}
        <img
          className="img-cover"
          src={
            member?.profile_picture ||
            `/mockup/img/user-${Number(id) % 2 ? '1' : '2'}.png`
          }
          alt="user"
        />
        {/* </NavLink> */}
      </div>
      <div className={styles.reviewsItemContent}>
        <h4 className={styles.reviewsItemName}>{member?.username || ''}</h4>
        <Rating className={styles.reviewsItemRating} rate={rating} />
        <div className={styles.reviewsItemMessage}>
          <p style={{ color: 'white' }}>{cutText(content, 97)}</p>
        </div>
      </div>
    </li>
  );
};

export default ReviewsItem;
