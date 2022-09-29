import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import styles from './BlogsAdd.module.scss';
import { useAddBlogMutation } from 'store/services/Dashboard/dashboard';
import { useTypedSelector } from 'hooks/useStore';
import { selectActiveDao } from 'store/features/common/slice';

interface BlogsAddProps {
  onClose: () => void;
  fetchData: () => void;
  onClose1: () => void;
}

const BlogsAdd: React.FC<BlogsAddProps> = ({ onClose, onClose1, fetchData }) => {
  const [addBlog] = useAddBlogMutation();
  const [link, setLink, _, clearlink] = useInput('');
  const activeDAO = useTypedSelector(selectActiveDao);
  const addBlogHandler = () => {
    addBlog({
      blog: {
        dao_id: activeDAO,
        link: link,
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
      <PopupTitle icon="/img/icons/file.png" title="Add Post" />
      <Input
        placeholder="Post link"
        title="Link"
        className={styles.input}
        value={link}
        onChange={setLink}
      />
      <Button color="orange" className={styles.addBtn} onClick={addBlogHandler}>
        <span>Add</span>
      </Button>
    </Popup>
  );
};

export default BlogsAdd;
