import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { RequestType } from '../../../../../../utils/activity/sendActivityUpdate';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useAddReviewsMutation,
  useAddUserReviewsMutation,
} from 'store/services/Dashboard/dashboard';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import InputStars from 'ui/@form/InputStars/InputStars';
import TextArea from 'ui/@form/TextArea/TextArea';
import { updateActivity } from 'utils/activity/updateActivity';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
// import styles from 'components/@pages/dashboard/styles/popups/BlogsPopup.module.scss';
import styles from '../styles/AddReviewPopup.module.scss';

interface AddReviewProps {
  onClose: () => void;
  fetchData: () => void;
  onClose1: () => void;
  user?: boolean;
}

const AddReview: React.FC<AddReviewProps> = ({ onClose, onClose1, fetchData, user }) => {
  const [addReview] = useAddReviewsMutation();
  const [addUserReview] = useAddUserReviewsMutation();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [stars, setStars] = useState(0);
  const [link, setLink, _, clearlink] = useInput<HTMLTextAreaElement>('');

  const computedForm = useMemo(() => {
    let starsValue = stars;
    let linkValue = link.trim();
    let isValid = starsValue > 0 && starsValue < 6 && linkValue !== '';

    return {
      isValid,
      starsValue,
      linkValue,
    };
  }, [stars, link]);

  const addBlogHandler = () => {
    if (!computedForm.isValid) {
      toast('Failure', 5000, 'Review fields cannot be empty', '')();
      return;
    }
    !user &&
      addReview({
        review: {
          dao_id: daoid!,
          content: computedForm.linkValue,
          member_id: getMemberId(),
          rating: computedForm.starsValue,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
          clearlink();
          onClose1();
          onClose();
          setTimeout(() => {
            fetchData();
          }, 3000);
        })
        .catch((err) => {
          console.error(err);
        });
    user &&
      addUserReview({
        review: {
          member_id: daoid!,
          content: computedForm.linkValue,
          reviewer_id: getMemberId(),
          rating: computedForm.starsValue,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
          updateActivity({
            actionObj: {
              type: 'reviewsAdded',
              value: {},
            },
            visibility: ActivityEnums.Visibility.PUBLIC,
            context: ActivityEnums.Context.DAO,
            type: RequestType.DAO,
          });
          clearlink();
          onClose1();
          onClose();
          setTimeout(() => {
            fetchData();
          }, 3000);
        })
        .catch((err) => {
          console.error(err);
        });
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/write.png"
        title={
          <>
            Post <strong>New</strong> Review
          </>
        }
      />
      <PopupSubtitle text="Rate the Project" className={styles.rateSubtitle} />
      <InputStars
        className={styles.rating}
        numberValue={computedForm.starsValue.toFixed(1)}
        value={stars}
        onChange={(value: number) => setStars(value)}
      />
      <PopupSubtitle text="Your Rewiew" className={styles.reviewSubtitle} />
      <TextArea
        placeholder="Write your review"
        value={link}
        onChange={setLink}
        className={styles.textArea}
      />
      <Button
        color="green"
        className={styles.postBtn}
        disabled={!computedForm.isValid}
        onClick={addBlogHandler}
      >
        <span>Post</span>
      </Button>
    </Popup>
  );
};

export default AddReview;
