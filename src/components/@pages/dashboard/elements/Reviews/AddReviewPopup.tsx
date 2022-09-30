import { selectActiveDao } from 'store/features/common/slice';
import { useAddReviewsMutation } from 'store/services/Dashboard/dashboard';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import styles from 'components/@pages/dashboard/styles/popups/BlogsPopup.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';

interface AddReviewProps {
  onClose: () => void;
  fetchData: () => void;
  onClose1: () => void;
}

const AddReview: React.FC<AddReviewProps> = ({ onClose, onClose1, fetchData }) => {
  const [addReview] = useAddReviewsMutation();
  const [link, setLink, _, clearlink] = useInput('');
  const [stars, setStars, __, clearStars] = useInput('');
  const activeDAO = useTypedSelector(selectActiveDao);
  const addBlogHandler = () => {
    if (
      stars !== '1' &&
      stars !== '2' &&
      stars !== '3' &&
      stars !== '4' &&
      stars !== '5'
    ) {
      alert('Rating must be between 1 and 5');
      clearStars();
      return;
    }
    const localData = localStorage.getItem('signUp');
    const data = JSON.parse(localData!);
    const member_id = data.member_id;

    addReview({
      review: {
        dao_id: activeDAO,
        content: link,
        member_id,
        rating: Number(stars),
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
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle icon="/img/icons/file.png" title="Add Review" />
      <Input
        placeholder="Post link"
        title="Review"
        className={styles.input}
        value={link}
        onChange={setLink}
      />
      <Input
        placeholder="Rating out of 5"
        title="Rating"
        className={styles.input}
        value={stars}
        onChange={setStars}
      />
      <div style={{ alignSelf: 'flex-end', marginTop: '25px' }}>
        <Button color="orange" className={styles.addBtn} onClick={addBlogHandler}>
          <span>Add</span>
        </Button>
      </div>
    </Popup>
  );
};

export default AddReview;
