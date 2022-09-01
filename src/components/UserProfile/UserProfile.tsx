import UserControls from './elements/UserControls';
import UserExtra from './elements/UserExtra';
import UserInfo from './elements/UserInfo';
import UserSettings from './elements/UserSettings';
import './styles/UserProfile.scss';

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
