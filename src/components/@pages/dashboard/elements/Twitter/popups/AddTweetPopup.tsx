import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import { useAddTweetMutation } from 'store/services/Dashboard/dashboard';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import styles from 'components/@popups/BlogsAdd/BlogsAdd.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';

interface AddTweetPopupProps {
  onClose: () => void;
}

const AddTweetPopup: React.FC<AddTweetPopupProps> = ({ onClose }) => {
  const [link, setLink, _, clearLink] = useInput('');
  const [addTweet] = useAddTweetMutation();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const handleAddTweet = () => {
    const id = link.split('/').slice(-1)[0];
    addTweet({ tweetId: id, linkId: daoid! }).then(() => {
      clearLink();
      onClose();
    });
  };
  return (
    <Popup className={styles.root}>
      <PopupTitle icon="/img/icons/file.png" title="Add Tweet" />
      <Input
        placeholder="Tweet link"
        className={styles.input}
        value={link}
        onChange={setLink}
      />
      <Button color="orange" className={styles.addBtn} onClick={handleAddTweet}>
        <span>Add</span>
      </Button>
    </Popup>
  );
};

export default AddTweetPopup;
