import React from 'react';
import PostsSVG, { postsSvgIcons } from '@ui/SVG/groups/PostsSVG';
import SocialsSVG, { socialsSvgIcon } from '@ui/SVG/groups/SocialsSVG';
import ConfirmIcon from '@ui/SVG/ConfirmIcon';
import { NavLink } from 'react-router-dom';

const BlockTwitterItem = ({
  idx,
  name,
  img,
  text,
  links,
  hashTags,
  date,
  confirmed,
  comments,
  shared,
  likes,
  color,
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
              <span style={{ color }}>{name}</span>
              {confirmed && <ConfirmIcon strokeColor={color} />}
            </h4>
            <span className="block-twitter-item__id">@{idx}</span>
          </div>
          <div className="block-twitter-item__socials">
            <button className="block-twitter-item__socials-btn">
              <SocialsSVG icon={socialsSvgIcon.twitter} />
            </button>
          </div>
        </header>
        <div className="block-twitter-item__content">
          <p className="block-twitter-item__text">{text}</p>
          {links.map((link, i) => (
            <a className="block-twitter-item__link" href={link} key={link}>
              {' '}
              {link}
            </a>
          ))}
          {hashTags.map((tag) => (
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
            <PostsSVG icon={postsSvgIcons.comments} />
            {comments}
          </NavLink>
          <NavLink
            to="#"
            className="block-twitter-item__info-item block-twitter-item__info-item_shared"
          >
            <PostsSVG icon={postsSvgIcons.shared} />
            {shared}
          </NavLink>
          <NavLink
            to="#"
            className="block-twitter-item__info-item block-twitter-item__info-item_likes"
          >
            <PostsSVG icon={postsSvgIcons.likes} />
            {likes}
          </NavLink>
        </div>
      </div>
    </li>
  );
};

export default BlockTwitterItem;
