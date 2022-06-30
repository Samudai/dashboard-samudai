import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getReviewsState } from '@/store/widgetFeatures/selectors';
import { fetchReviews } from '@/store/widgetFeatures/reviews/reviewsAsync';
import { clearReviewsData } from '@/store/widgetFeatures/reviews/reviewsSlice';
import Block from '@components/Block/Block';
import colors from '@/constants/color.json';
import Rating from '@ui/Rating/Rating';
import ReviewsItem from './ReviewsItem';
import getRating from './getRating';
import './Reviews.scss';

const Reviews = (props = {}) => {
  const { data } = useSelector(getReviewsState);
  const dispatch = useDispatch();
  const averageRating = getRating(data);

  useEffect(() => {
    dispatch(fetchReviews());
    return () => dispatch(clearReviewsData());
  }, []);

  return (
    <Block {...props} className="reviews">
      <Block.Header>
        <Block.Title>Reviews</Block.Title>
      </Block.Header>
      <h4 className="reviews__suptitle">Overall rating</h4>
      <div className="reviews__info">
        <span className="reviews-info__info-average">{averageRating}</span>
        <Rating
          className="reviews-info__info-rating"
          rate={averageRating}
          color={colors.green}
        />
        <span className="reviews-info__info-votes">{data.length} Votes</span>
      </div>
      <Block.Scrollable component="ul" className="reviews__list">
        {data.map(ReviewsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Reviews;
