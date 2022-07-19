import { formatOverflowText } from 'root/utils/format';

const BlogsItem = ({ idx, img, title, text }: any) => {
  return (
    <li className="blogs-item" key={idx}>
      <a href="/#" className="blogs-item__anchor">
        <div className="blogs-item__img">
          <img src={img} alt="img" />  
        </div>
        <h3 className="blogs-item__title">{title}</h3>
        <p className="blogs-item__text">{formatOverflowText(text, 52)}</p>
      </a>
    </li>
  );
};

export default BlogsItem;
