import Block from 'components/Block/Block';
import FavoriteDaoItem from './FavoriteDaoItem';
import { data } from './temp_data';
import '../../styles/FavoriteDao.scss';

const FavoriteDao: React.FC = () => {
  return (
    <Block className="favorite-dao">
      <Block.Header>
        <Block.Title>Favorite DAOs</Block.Title>
        <Block.Link />
      </Block.Header>
      <Block.Scrollable className="favorite-dao__list" component="ul">
        {data.map((dao) => (
          <FavoriteDaoItem {...dao} key={dao.id} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default FavoriteDao;
