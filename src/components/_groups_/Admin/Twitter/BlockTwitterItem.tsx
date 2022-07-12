import { NavLink } from 'react-router-dom';
import HeartIcon from '@ui/SVG/HeartIcon';
import CommentsIcon from '@ui/SVG/CommentsIcon';
import SharedIcon from '@ui/SVG/SharedIcon';
import Twitter from '@ui/SVG/socials/Twitter';
import VerifyIcon from '@ui/SVG/VerifyIcon';

const BlockTwitterItem: React.FC<any> = ({
  idx,
  name,
  img,
  text,
  links,
  hashTags,
  date,
  verified,
  comments,
  shared,
  likes,
}) => {
  return (
    <li className="block-twitter-item" key={idx}>
      <div className="block-twitter-item__wrapper">
        <header className="block-twitter-item__header">
          <div className="block-twitter-item__img">
            <img className="img-cover" src={img} alt="user" />
          </div>
          <div className="block-twitter-item__user">
            <h4 className="block-twitter-item__name">
              <span>{name}</span>
              {verified && <VerifyIcon />}
            </h4>
            <span className="block-twitter-item__id">@{idx}</span>
          </div>
          <div className="block-twitter-item__socials">
            <button className="block-twitter-item__socials-btn">
              <Twitter />
            </button>
          </div>
        </header>
        <div className="block-twitter-item__content">
          <p className="block-twitter-item__text">{text}</p>
          {(links as any[]).map((link, i) => (
            <a className="block-twitter-item__link" href={link} key={link}>
              {' '}
              {link}
            </a>
          ))}
          {(hashTags as any[]).map((tag) => (
            <span className="block-twitter-item__tag" key={tag}>
              {' '}
              {tag}
            </span>
          ))}
        </div>
        <p className="block-twitter-item__date">{date}</p>
        <div className="block-twitter-item__info">
          <NavLink
            to="#"
            className="block-twitter-item__info-item block-twitter-item__info-item_comments"
          >
            <CommentsIcon />
            {comments}
          </NavLink>
          <NavLink
            to="#"
            className="block-twitter-item__info-item block-twitter-item__info-item_shared"
          >
            <SharedIcon />
            {shared}
          </NavLink>
          <NavLink
            to="#"
            className="block-twitter-item__info-item block-twitter-item__info-item_likes"
          >
            <HeartIcon />
            {likes}
          </NavLink>
        </div>
      </div>
    </li>
  );
};

export default BlockTwitterItem;
