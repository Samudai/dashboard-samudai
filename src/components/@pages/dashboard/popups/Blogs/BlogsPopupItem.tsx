import { NavLink } from 'react-router-dom';
import dayjs from 'dayjs';
import { blogData } from 'store/services/Dashboard/model';
import Popup from 'components/@popups/components/Popup/Popup';
import ClockIcon from 'ui/SVG/ClockIcon';
import EyeIcon from 'ui/SVG/EyeIcon';
import { cutText } from 'utils/format';
import { openUrl } from 'utils/linkOpen';
import { IBlog } from 'utils/types/Blogs';
import styles from '../../styles/popups/BlogsPopupItem.module.scss';

interface BlogsPopupItemProps {
  blog: blogData;
}

const BlogsPopupItem: React.FC<BlogsPopupItemProps> = ({ blog: item }) => {
  return (
    <Popup className={styles.root}>
      <li className={styles.blogItem} key={item.id}>
        <div className={styles.blogWrapper}>
          <div
            className={styles.blogImage}
            onClick={() => {
              window.open(openUrl(item.link), '_blank');
            }}
          >
            <div className="blogs-item__img">
              <img
                src={item?.metadata?.ogImage?.url || ''}
                alt="img"
                className="img-cover"
              />
            </div>
            <h3 className="blogs-item__title">{cutText(item.metadata.ogTitle, 30)}</h3>
            <p className="blogs-item__text">{cutText(item.metadata.ogDescription, 52)}</p>
          </div>
        </div>
      </li>
    </Popup>
  );
};

export default BlogsPopupItem;
