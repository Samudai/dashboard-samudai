import UserControls from './UserControls/UserControls';
import UserExtra from './UserExtra/UserExtra';
import UserInfo from './UserInfo/UserInfo';
import UserSettings from './UserSettings/UserSettings';
import './UserProfile.scss';

const UserProfile: React.FC = () => {
  return (
    <div className="user-profile">
      <div className="user-profile__wrapper">
        <div className="user-profile__info">
          <UserInfo />
        </div>
        <div className="user-profile__controls">
          <UserControls call feed />
        </div>
        <div className="user-profile__extra">
          <UserExtra />
        </div>
        <div className="user-profile__settings">
          <UserSettings />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
