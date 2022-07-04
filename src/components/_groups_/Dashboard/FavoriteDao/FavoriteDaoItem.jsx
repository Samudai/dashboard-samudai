import React from 'react';
import VerifyIcon from '@ui/SVG/VerifyIcon';
import HeartIcon from '@ui/SVG/posts/HeartIcon';

const FavoriteDaoItem = ({ img, name, id, verified }) => {
  return (
    <li className="favorite-dao-item">
      <div className="favorite-dao-item__img">
        <img src={img} alt="img" />
      </div>
      <div className="favorite-dao-item__content">
        <h3 className="favorite-dao-item__name">
          <span>{name}</span>
          {verified && <VerifyIcon />}
        </h3>
        <p className="favorite-dao-item__id">
          @{id}
        </p>
      </div>
      <div className="favorite-dao-item__heart">
        <HeartIcon />
      </div>
    </li>
  );
}

export default FavoriteDaoItem;