import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import FavoriteDaoItem from './FavoriteDaoItem';
import './FavoriteDao.scss';
import Block from 'components/Block/Block';

const FavoriteDao: React.FC = () => {
  const data = useTypedSelector(selectUserData);

  return (
    <Block className="favorite-dao">
      <Block.Header>
        <Block.Title>Favorite DAOs</Block.Title>
        <Block.Detail type="vertical"></Block.Detail>
      </Block.Header>
      <Block.Scrollable className="favorite-dao__list" component="ul">
        {data?.favorite_dao.map((dao) => (
          <FavoriteDaoItem {...dao} key={dao.id} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default FavoriteDao;
