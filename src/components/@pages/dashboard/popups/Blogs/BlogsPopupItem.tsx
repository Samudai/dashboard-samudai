import dayjs from 'dayjs';
import { NavLink } from 'react-router-dom';
import { IBlog } from 'utils/types/Blogs';
import ClockIcon from 'ui/SVG/ClockIcon';
import EyeIcon from 'ui/SVG/EyeIcon';
import styles from '../../styles/popups/BlogsPopupItem.module.scss';
import { blogData } from 'store/services/Dashboard/model';
// import styles from '../../styles/BlogsPopupItem.module.scss';

interface BlogsPopupItemProps {
  blog: blogData;
}

const BlogsPopupItem: React.FC<BlogsPopupItemProps> = ({ blog }) => {
  return (
    <li className={styles.blogItem} key={blog.id}>
      <div className={styles.blogWrapper}>
        <div
          className={styles.blogImage}
          onClick={() => {
            window.open(blog.link);
          }}
        >
          <iframe src={blog.link} height={'100px'} width={'300px'} title={blog.id} />
        </div>
      </div>
    </li>
  );
};

export default BlogsPopupItem;
