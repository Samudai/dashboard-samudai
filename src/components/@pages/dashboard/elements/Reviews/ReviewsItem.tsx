import { NavLink } from 'react-router-dom';
import Rating from 'ui/Rating/Rating';
import { cutText } from 'utils/format';

const ReviewsItem: React.FC<any> = ({ id, img, name, member_id, rating, content }) => {
  return (
    <li className="reviews-item" key={id}>
      <div className="reviews-item__user">
        <NavLink to={'#' + id}>
          <img
            className="img-cover"
            src={`/mockup/img/user-${Number(id) % 2 ? '1' : '2'}.png`}
            alt="user-img"
          />
        </NavLink>
      </div>
      <div className="reviews-item__content">
        <h4 className="reviews-item__name">{member_id.slice(0, 5)}</h4>
        <Rating className="reviews-item__rating" rate={rating} />
        <div className="reviews-item__message">
          <p>{cutText(content, 97)}</p>
        </div>
      </div>
    </li>
  );
};

export default ReviewsItem;
