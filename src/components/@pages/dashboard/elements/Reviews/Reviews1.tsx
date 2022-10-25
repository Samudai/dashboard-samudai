import { useEffect, useState } from 'react';
import React from 'react';
import { useParams } from 'react-router-dom';
import AddReviewPopup from './popups/AddReviewPopup';
import ReviewPopup from './popups/ReviewPopUp';
import axios from 'axios';
import clsx from 'clsx';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useAddUserReviewsMutation,
  useLazyGetUserReviewQuery,
} from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import Rating from 'ui/Rating/Rating';
import FavoriteIcon from 'ui/SVG/FavoriteIcon';
import { getMemberId } from 'utils/utils';
import ReviewPreview from './ReviewPreview';
import ReviewsItem from './ReviewsItem';
import ReviewsSkeleton from './ReviewsSkeleton';
import styles from '../../styles/Reviews.module.scss';
import styles1 from '../Reviews/styles/ReviewPopup.module.scss';
import Button from "ui/@buttons/Button/Button";
import PlusIcon from "ui/SVG/PlusIcon";

interface ReviewsProps {
  className?: string;
}

const Reviews1: React.FC<ReviewsProps> = ({ className }) => {
  const [data, setData] = useState<any[]>([]);
  const reviewPopupState = usePopup();
  const reviewAdd = usePopup();
  const [getReview] = useLazyGetUserReviewQuery();
  const { memberid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [loading, setLoading] = useState(false);
  const [totalRatings, setTotalRatings] = useState(0);
  const sameProfile = getMemberId() === memberid;
  const fetchData = () => {
    setLoading(true);
    getReview(getMemberId())
      .unwrap()
      .then((res) => {
        console.log(res.data);
        setData(res?.data?.reviews || []);
        setLoading(false);
        console.log(res);
        let totalRatings = 0;
        res?.data?.reviews?.forEach((item: any) => {
          totalRatings += Number(item.rating);
        });
        setTotalRatings(totalRatings);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className={clsx(styles.root, className)}>
      {data.length > 0 && (
        <Block.Header className={styles.header}>
          <Block.Title>Reviews</Block.Title>
          <Block.Link onClick={reviewPopupState.open} />
        </Block.Header>
      )}
      <Block.Scrollable>
        <Skeleton loading={loading} skeleton={<ReviewsSkeleton />}>
          {data.length > 0 ? (
            <div className={styles.main}>
              {!sameProfile && (
                <div style={{ marginLeft: '38%' }}>
                  <Button onClick={reviewAdd.open}>
                    <PlusIcon /> Post
                  </Button>
                </div>
              )}
              <h4 className={styles.suptitle}>Overall rating</h4>
              <div className={styles.info}>
                <span className={styles.infoAverage}>
                  {(totalRatings / data.length).toFixed(2)}
                </span>
                <Rating
                  className={styles1.controlsRating}
                  rate={totalRatings / data.length}
                />
                <span className={styles.infoVotes}>{data?.length} Votes</span>
              </div>
              <ul className={styles.list}>{data?.slice(0, 2).map(ReviewsItem)}</ul>
            </div>
          ) : (
            <div className={styles.reviewsPreview}>
              <h2 className={styles.reviewsPreviewTitle}>Reviews</h2>
              {!sameProfile && (
                <button className={styles.reviewsPreviewBtn} onClick={reviewAdd.open}>
                  <FavoriteIcon />
                  <span>Post a Review</span>
                </button>
              )}
              <ReviewPreview className={styles.reviewsPreviewPreview} />
            </div>
          )}
        </Skeleton>
      </Block.Scrollable>
      <PopupBox active={reviewPopupState.active} onClose={reviewPopupState.close}>
        <ReviewPopup
          reviews={data || []}
          fetchData={fetchData}
          openAddPopup={reviewAdd.open}
          average={totalRatings / data.length}
          total={data.length}
          sameProfile={sameProfile}
          contributor={true}
        />
      </PopupBox>
      <PopupBox active={reviewAdd.active} onClose={reviewAdd.close}>
        <AddReviewPopup
          onClose={reviewPopupState.close}
          fetchData={fetchData}
          onClose1={reviewAdd.close}
          user
        />
      </PopupBox>
    </Block>
  );
};

export default Reviews1;
