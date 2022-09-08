import { memo } from 'react';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import '../styles/UserInfo.scss';

const UserInfo: React.FC = memo(() => {
  const user = useTypedSelector(selectUserData);

  return user ? (
    <div className="user-info">
      <div className="user-info__image">
        <img src={user.avatar} alt="avatar" />
      </div>
      <h3 className="user-info__name">
        {user.fullname.split(" ")[0]} {user.fullname.split(" ")[1].substr(0, 1)}
      </h3>
      <p className="user-info__location">
        <img src="/mockup/img/us.png" alt="us" />
        <span>{user.location}</span>
      </p>
      <p className="user-info__rating">
        <span>Rating</span>
        <strong>{user.rating}</strong>
      </p>
    </div>
  ) : null;
});

export default UserInfo;
