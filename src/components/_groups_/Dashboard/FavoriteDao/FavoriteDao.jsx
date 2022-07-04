import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import Block from '@components/Block/Block';
import './FavoriteDao.scss';
import FavoriteDaoItem from './FavoriteDaoItem';

const FavoriteDao = (props) => {
  const { daos } = useSelector(getUserState);

  return (
    <Block className="favorite-dao">
      <Block.Header>
        <Block.Title>Favorite DAOs</Block.Title>
        <Block.Detail type="vertical"></Block.Detail>
      </Block.Header>
      <Block.Scrollable className="favorite-dao__list" component="ul">
        {daos.map(dao => (
          <FavoriteDaoItem {...dao} key={dao.id} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default FavoriteDao;
