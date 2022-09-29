import { useEffect, useState } from 'react';
import getRating from './utils/getRating';
import axios from 'axios';
import clsx from 'clsx';
import { selectActiveDao } from 'store/features/common/slice';
import { useLazyGetReviewQuery } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Rating from 'ui/Rating/Rating';
import ReviewPopup from './ReviewPopUp';
import ReviewsItem from './ReviewsItem';
import ReviewsSkeleton from './ReviewsSkeleton';
import '../../styles/Reviews.scss';

interface ReviewsProps {
  className?: string;
}

const Reviews: React.FC<ReviewsProps> = ({ className }) => {
  const [data, setData] = useState<any[]>([]);
  const reviewPopupState = usePopup();
  // const averageRating = getRating(data);
  const activeDAO = useTypedSelector(selectActiveDao);
  const [loading, setLoading] = useState(false);
  const [getReview] = useLazyGetReviewQuery();
  const [totalRatings, setTotalRatings] = useState(0);
  // const [fetchData, loading] = useRequest(async () => {
  //   const { data } = await axios.get<any[]>('/mockup/reviews.json');
  //   setData(data);
  // });
  const fetchData = () => {
    setLoading(true);
    getReview(activeDAO)
      .unwrap()
      .then((res) => {
        console.log(res.data);
        setData(res?.data || []);
        setLoading(false);
        console.log(res);
        let totalRatings = 0;
        res?.data?.forEach((item: any) => {
          totalRatings += Number(item.rating);
        });
        setTotalRatings(totalRatings);
      });
  };

  useEffect(() => {
    fetchData();
  }, [activeDAO]);

  return (
    <Block className={clsx('reviews', className)}>
      <Block.Header className="review__header">
        <Block.Title>Reviews</Block.Title>
        <Block.Link onClick={reviewPopupState.open} />
      </Block.Header>
      <Block.Scrollable className="reviews__content">
        <Skeleton loading={loading} skeleton={<ReviewsSkeleton />}>
          <h4 className="reviews__suptitle">Overall rating</h4>
          <div className="reviews__info">
            <span className="reviews-info__info-average">{totalRatings}</span>
            <Rating className="reviews-info__info-rating" rate={totalRatings / 5} />
            <span className="reviews-info__info-votes">{data?.length} Votes</span>
          </div>
          <ul className="reviews__list">{data?.slice(0, 2).map(ReviewsItem)}</ul>
        </Skeleton>
      </Block.Scrollable>
      <PopupBox active={reviewPopupState.active} onClose={reviewPopupState.close}>
        <ReviewPopup
          reviews={data || []}
          fetchData={fetchData}
          onClose1={reviewPopupState.close}
        />
      </PopupBox>
    </Block>
  );
};

export default Reviews;
