import dayjs from 'dayjs';
import { NavLink } from 'react-router-dom';
import { IBlog } from 'utils/types/Blogs';
import ClockIcon from 'ui/SVG/ClockIcon';
import EyeIcon from 'ui/SVG/EyeIcon';
import styles from '../../styles/popups/BlogsPopupItem.module.scss';

interface BlogsPopupItemProps {
  blog: IBlog;
}

const BlogsPopupItem: React.FC<BlogsPopupItemProps> = ({ blog }) => {
  return (
    <li className={styles.blogItem} key={blog.id}>
      <div className={styles.blogWrapper}>
        <div className={styles.blogImage}>
          <img src={blog.img} alt="img" className="img-cover" />
        </div>
        <div className={styles.blogContent}>
          <header className={styles.blogHead}>
            <h4 className={styles.blogTopic}>{blog.topic}</h4>
            <p className={styles.blogCreated}>
              {dayjs(blog.created_at).format('MMM DD YYYY')}
            </p>
          </header>
          <h3 className={styles.blogTitle}>{blog.title}</h3>
          <p className={styles.blogDescription}>{blog.content}</p>
          <footer className={styles.blogFoot}>
            <p className={styles.blogTime}>
              <ClockIcon />
              <span>{blog.read_time}</span>
            </p>
            <p className={styles.blogReads}>
              <EyeIcon />
              <span>{(blog.read / 1000).toFixed(0)}K</span>
              <span>Reads</span>
            </p>
            <NavLink to={blog.link} className={styles.blogLink}>
              View
            </NavLink>
          </footer>
        </div>
      </div>
    </li>
  );
};

export default BlogsPopupItem;
