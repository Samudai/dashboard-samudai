import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import colors from '@/constants/color.json';
import reviewsData from '@/mockup/reviews/data';
import Rating from '@ui/Rating/Rating';
import ReviewsItem from './ReviewsItem';
import './Reviews.scss';

const Reviews = (props = {}) => {
  const {mini, className, ...restProps} = props;
  const averageRating = reviewsData.reduce((acc, { rating }) => acc + rating, 0) / reviewsData.length;

  return (
    <Block {...restProps} className={cn("reviews", className)}>
      <Block.Header>
        <Block.Title>Reviews</Block.Title>
      </Block.Header>
      <h4 className="reviews__suptitle">Overall rating</h4>
      <div className="reviews__info">
        <span className="reviews-info__info-average">{averageRating}</span>
        <Rating className="reviews-info__info-rating" rate={averageRating} color={colors.green} />
        <span className="reviews-info__info-votes">{reviewsData.length} Votes</span>
      </div>
      <Block.Scrollable component="ul" className="reviews__list">
        {reviewsData.map(ReviewsItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default Reviews;