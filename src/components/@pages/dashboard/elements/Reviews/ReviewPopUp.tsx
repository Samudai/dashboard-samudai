import { useEffect, useState } from 'react';
import { IBlog } from 'utils/types/Blogs';
import { mockup_blogs } from 'root/mockup/blogs';
import useInput from 'hooks/useInput';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import AddReviewPopup from './AddReviewPopup';
import styles from 'components/@pages/dashboard/styles/popups/BlogsPopup.module.scss';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import BlogsAdd from 'components/@popups/BlogsAdd/BlogsAdd';
import { blogData } from 'store/services/Dashboard/model';
import ReviewsItem from './ReviewsItem';
import '../../styles/Reviews.scss';

interface ReviewPopupProps {
  reviews: blogData[];
  fetchData: () => void;
  onClose1: () => void;
}

const ReviewPopup: React.FC<ReviewPopupProps> = ({ reviews, fetchData, onClose1 }) => {
  const reviewAdd = usePopup();

  return (
    <Popup className={styles.root}>
      <div className={styles.head}>
        <h2 className={styles.headTitle}> Reviews</h2>
        <Button color="orange" onClick={reviewAdd.open}>
          <PlusIcon />
          <span>Add Review</span>
        </Button>
      </div>
      <ul className="reviews__list">{reviews.map(ReviewsItem)}</ul>
      <PopupBox active={reviewAdd.active} onClose={reviewAdd.close}>
        <AddReviewPopup
          onClose={onClose1}
          fetchData={fetchData}
          onClose1={reviewAdd.close}
        />
      </PopupBox>
    </Popup>
  );
};

export default ReviewPopup;
