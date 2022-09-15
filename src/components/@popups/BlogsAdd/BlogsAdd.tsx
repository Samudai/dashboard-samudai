import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import styles from './BlogsAdd.module.scss';

interface BlogsAddProps {}

const BlogsAdd: React.FC<BlogsAddProps> = () => {
  const [title, setTitle] = useInput('');
  const [link, setLink] = useInput('');

  return (
    <Popup className={styles.root}>
      <PopupTitle icon="/img/icons/file.png" title="Add Post" />
      <Input 
        placeholder="Post title"
        title="Title"
        className={styles.input}
        value={title}
        onChange={setTitle}
      />
      <Input 
        placeholder="Post link"
        title="Link"
        className={styles.input}
        value={link}
        onChange={setLink}
      />
      <Button color='orange' className={styles.addBtn}>
        <span>Add</span>
      </Button>
    </Popup>
  );
};

export default BlogsAdd;
