import { useNavigate } from 'react-router-dom';
import HeartIcon from 'ui/SVG/HeartIcon';
import VerifyIcon from 'ui/SVG/VerifyIcon';

const FavoriteDaoItem: React.FC<any> = ({
  dao_id,
  profile_picture,
  name,
  id,
  verified,
}) => {
  const navigate = useNavigate();
  return (
    <li className="favorite-dao-item" onClick={() => navigate(`/${dao_id}/dashboard/1`)}>
      <div className="favorite-dao-item__img">
        <img src={profile_picture || '/mockup/img/user-4.png'} alt="img" />
      </div>
      <div className="favorite-dao-item__content">
        <h3 className="favorite-dao-item__name">
          <span>{name}</span>
          {verified && <VerifyIcon />}
        </h3>
        <p className="favorite-dao-item__id">{name}</p>
      </div>
      <div className="favorite-dao-item__heart">
        <HeartIcon />
      </div>
    </li>
  );
};

export default FavoriteDaoItem;
