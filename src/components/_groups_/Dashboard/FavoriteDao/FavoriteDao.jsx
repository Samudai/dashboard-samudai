import React from 'react';
import Block from '@components/Block/Block';
import './FavoriteDao.scss';

const FavoriteDao = (props) => {
  return (
    <Block className="favorite-dao">
      <Block.Header>
        <Block.Title>Favorite DAOs</Block.Title>
      </Block.Header>
    </Block>
  );
};

export default FavoriteDao;
