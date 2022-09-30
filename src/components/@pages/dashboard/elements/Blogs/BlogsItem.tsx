import { IBlog } from 'utils/types/Blogs';
import { cutText } from 'utils/format';
import { blogData } from 'store/services/Dashboard/model';

const BlogsItem: React.FC<{ item: blogData }> = ({ item }) => {
  return (
    <li
      className="blogs-item"
      onClick={() => {
        window.open(item.link);
      }}
    >
      <iframe src={item.link} height={'100px'} width={'100px'} title={item.id} />
      {/* <a href="/#" className="blogs-item__anchor">
        <div className="blogs-item__img">
          <img src={item.img} alt="img" className="img-cover" />
        </div>
        <h3 className="blogs-item__title">{item.title}</h3>
        <p className="blogs-item__text">{cutText(item.content, 52)}</p>
      </a> */}
    </li>
  );
};

export default BlogsItem;
