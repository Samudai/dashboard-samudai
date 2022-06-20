import { overflowText } from '@/scripts/overflowText';
import Rating from '@ui/Rating/Rating';
import React from 'react';
import { NavLink } from 'react-router-dom';

const ReviewsItem = ({
  idx, img, color, name,
  rating, text
}) => {
  return (
    <li className="reviews-item" key={idx}>
      <div className="reviews-item__user">
        <NavLink to={"#" + idx} className="reviews-item__user-img">
          <img className="img-cover" src={img} alt="user-img" />
        </NavLink>
      </div>
      <div className="reviews-item__content">
        <h4 className="reviews-item__name">{name}</h4>
        <Rating 
          className="reviews-item__rating"
          rate={rating}
          color={color}
        />
        <div className="reviews-item__message">
          <p>{overflowText(text, 97)}</p>
        </div>
      </div>
    </li>
  );
}

export default ReviewsItem;