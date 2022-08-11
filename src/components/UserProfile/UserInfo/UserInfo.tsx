import './UserInfo.scss';
import { useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/slice';
import PlanetIcon from 'ui/SVG/PlanetIcon';

const UserInfo: React.FC = () => {
  const user = useTypedSelector(selectUserData);

  return user ? (
    <div className="user-info">
      <div className="user-info__image">
        <img src={user.img} alt="avatar" />
      </div>
      <h3 className="user-info__name">
        {user.firstName} {user.lastName.substr(0, 1)}
      </h3>
      <p className="user-info__location">
        <img src="/mockup/img/us.png" alt="us" />
        <span>{user.location}</span>
      </p>
      <p className="user-info__timezone">
        <PlanetIcon />
        <span>UTC +4</span>
      </p>
      <p className="user-info__rating">
        <span>Rating</span>
        <strong>{user.rating}</strong>
      </p>
    </div>
  ) : null;
};

export default UserInfo;
