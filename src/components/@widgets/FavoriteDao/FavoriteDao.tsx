import { selectUserDaos } from 'store/features/user/userSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import FavoriteDaoItem from './FavoriteDaoItem';
import './FavoriteDao.scss';

const FavoriteDao: React.FC = () => {
  const daos = useTypedSelector(selectUserDaos);

  return (
    <Block className="favorite-dao">
      <Block.Header>
        <Block.Title>Favorite DAOs</Block.Title>
        <Block.Detail type="vertical"></Block.Detail>
      </Block.Header>
      <Block.Scrollable className="favorite-dao__list" component="ul">
        {daos.map((dao) => (
          <FavoriteDaoItem {...dao} key={dao.id} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default FavoriteDao;
