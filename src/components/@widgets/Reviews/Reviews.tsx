import { useEffect, useState } from 'react';
import ReviewsSkeleton from './partials/ReviewsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Rating from 'ui/Rating/Rating';
import ReviewsItem from './ReviewsItem';
import getRating from './getRating';
import './Reviews.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Reviews: React.FC = (props = {}) => {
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
    <Block className="reviews">
      <Block.Header>
        <Block.Title>Reviews</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton loading={loading} skeleton={<ReviewsSkeleton />}>
          <h4 className="reviews__suptitle">Overall rating</h4>
          <div className="reviews__info">
            <span className="reviews-info__info-average">{averageRating}</span>
            <Rating
              className="reviews-info__info-rating"
              rate={averageRating}
            />
            <span className="reviews-info__info-votes">
              {data.length} Votes
            </span>
          </div>
          <ul className="reviews__list">{data.map(ReviewsItem)}</ul>
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Reviews;
