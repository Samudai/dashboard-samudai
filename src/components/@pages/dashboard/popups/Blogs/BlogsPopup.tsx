import { useEffect, useState } from 'react';
import { IBlog } from 'root/@types/Blogs';
import { mockup_blogs } from 'root/mockup/blogs';
import useInput from 'hooks/useInput';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import BlogsPopupItem from './BlogsPopupItem';
import styles from '../../styles/popups/BlogsPopup.module.scss';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import BlogsAdd from 'components/@popups/BlogsAdd/BlogsAdd';

interface BlogsPopupProps {}

const BlogsPopup: React.FC<BlogsPopupProps> = () => {
  const blogsAdd = usePopup();
  const [search, setSearch] = useInput('');
  const [blogs, setBlogs] = useState<IBlog[]>([]);

  useEffect(() => {
    setBlogs(mockup_blogs);
  }, []);

  return (
    <Popup className={styles.root}>
      <div className={styles.head}>
        <h2 className={styles.headTitle}>Lasted Blogs</h2>
        <Button color="orange" onClick={blogsAdd.open}>
          <PlusIcon />
          <span>Add Post</span>
        </Button>
      </div>
      <Input
        placeholder="Search Blogs"
        className={styles.search}
        value={search}
        onChange={setSearch}
        icon={<Magnifier className={styles.searchIcon} />}
      />
      <ul className={styles.blogs}>
        {blogs.map((blog) => (
          <BlogsPopupItem blog={blog} key={blog.id} />
        ))}
      </ul>
      <PopupBox active={blogsAdd.active} onClose={blogsAdd.close}>
        <BlogsAdd />
      </PopupBox>
    </Popup>
  );
};

export default BlogsPopup;
