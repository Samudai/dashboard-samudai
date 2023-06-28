import { blogData } from 'store/services/Dashboard/model';
// import styles from 'components/@pages/dashboard/styles/Reviews.module.scss';
import Popup from 'components/@popups/components/Popup/Popup';
import { cutText } from 'utils/format';
import { openUrl } from 'utils/linkOpen';
import { IBlog } from 'utils/types/Blogs';

const BlogsItem: React.FC<{ item: blogData }> = ({ item }) => {
    return (
        <li
            className="blogs-item"
            onClick={() => {
                window.open(openUrl(item.link), '_blank');
            }}
            data-analytics-click={`blog_item_click_${item.id}`}
        >
            <div className="blogs-item__img" style={{ marginTop: '10px' }}>
                <img src={item?.metadata?.ogImage?.url || ''} alt="img" className="img-cover" />
            </div>
            <h3 className="blogs-item__title">{cutText(item.metadata.ogTitle, 19)}</h3>
            <p className="blogs-item__text">{cutText(item.metadata.ogDescription, 52)}</p>
        </li>
    );
};

// const BlogsItem = ({ idx, img, title, text }) => {
//   return (
//     <li className="blogs-item" key={idx}>
//       <a href="#" className="blogs-item__anchor">
//         <div className="blogs-item__img">
//           <img src={img} alt="img" />
//         </div>
//         <h3 className="blogs-item__title">{title}</h3>
//         <p className="blogs-item__text">{overflowText(text, 52)}</p>
//       </a>
//     </li>
//   );
// };

export default BlogsItem;
