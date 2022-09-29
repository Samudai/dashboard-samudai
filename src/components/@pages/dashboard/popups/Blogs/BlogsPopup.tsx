import { useEffect, useState } from 'react';
import { IBlog } from 'utils/types/Blogs';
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
import { blogData } from 'store/services/Dashboard/model';

interface BlogsPopupProps {
  blogs: blogData[];
  fetchData: () => void;
  onClose1: () => void;
}

const BlogsPopup: React.FC<BlogsPopupProps> = ({ blogs, fetchData, onClose1 }) => {
  const blogsAdd = usePopup();

  return (
    <Popup className={styles.root}>
      <div className={styles.head}>
        <h2 className={styles.headTitle}>Latest Blogs</h2>
        <Button color="orange" onClick={blogsAdd.open}>
          <PlusIcon />
          <span>Add Post</span>
        </Button>
      </div>
      <ul className={styles.blogs}>
        {blogs.map((blog) => (
          <BlogsPopupItem blog={blog} key={blog.id} />
        ))}
      </ul>
      <PopupBox active={blogsAdd.active} onClose={blogsAdd.close}>
        <BlogsAdd onClose={onClose1} fetchData={fetchData} onClose1={blogsAdd.close} />
      </PopupBox>
    </Popup>
  );
};

export default BlogsPopup;
