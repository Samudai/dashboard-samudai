import { NavLink } from 'react-router-dom';
import { formatOverflowText } from 'root/utils/format';
import Rating from 'ui/Rating/Rating';

const ReviewsItem: React.FC<any> = ({ idx, img, name, rating, text }) => {
  return (
    <li className="reviews-item" key={idx}>
      <div className="reviews-item__user">
        <NavLink to={'#' + idx} className="reviews-item__user-img">
          <img className="img-cover" src={img} alt="user-img" />
        </NavLink>
      </div>
      <div className="reviews-item__content">
        <h4 className="reviews-item__name">{name}</h4>
        <Rating className="reviews-item__rating" rate={rating} />
        <div className="reviews-item__message">
          <p>{formatOverflowText(text, 97)}</p>
        </div>
      </div>
    </li>
  );
};

export default ReviewsItem;
