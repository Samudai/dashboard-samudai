import { useEffect, useState } from 'react';
import getRating from './utils/getRating';
import axios from 'axios';
import clsx from 'clsx';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Rating from 'ui/Rating/Rating';
import ReviewsItem from './ReviewsItem';
import ReviewsSkeleton from './ReviewsSkeleton';
import '../../styles/Reviews.scss';

interface ReviewsProps {
  className?: string;
}

const Reviews: React.FC<ReviewsProps> = ({ className }) => {
  const [data, setData] = useState<any[]>([]);
  const averageRating = getRating(data);
  const [fetchData, loading] = useRequest(async () => {
    const { data } = await axios.get<any[]>('/mockup/reviews.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className={clsx('reviews', className)}>
      <Block.Header className="review__header">
        <Block.Title>Reviews</Block.Title>
        <Block.Link />
      </Block.Header>
      <Block.Scrollable className="reviews__content">
        <Skeleton loading={loading} skeleton={<ReviewsSkeleton />}>
          <h4 className="reviews__suptitle">Overall rating</h4>
          <div className="reviews__info">
            <span className="reviews-info__info-average">{averageRating}</span>
            <Rating className="reviews-info__info-rating" rate={averageRating} />
            <span className="reviews-info__info-votes">{data.length} Votes</span>
          </div>
          <ul className="reviews__list">{data.map(ReviewsItem)}</ul>
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Reviews;
