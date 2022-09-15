import { IBlog } from 'root/@types/Blogs';
import { cutText } from 'utils/format';

const BlogsItem: React.FC<{ item: IBlog }> = ({ item }) => {
  return (
    <li className="blogs-item">
      <a href="/#" className="blogs-item__anchor">
        <div className="blogs-item__img">
          <img src={item.img} alt="img" className='img-cover' />
        </div>
        <h3 className="blogs-item__title">{item.title}</h3>
        <p className="blogs-item__text">{cutText(item.content, 52)}</p>
      </a>
    </li>
  );
};

export default BlogsItem;
