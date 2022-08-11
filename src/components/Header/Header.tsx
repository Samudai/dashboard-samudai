import { NavLink } from 'react-router-dom';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/slice';
import routes from 'root/router/routes';
import Settings from 'ui/SVG/Settings';
import Notification from 'ui/SVG/Notification';
import './Header.scss';
import { toggleActivity } from 'store/features/popup/slice';

interface HeaderProps {
  title?: string | (() => JSX.Element);
  hello?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, hello }) => {
  const user = useTypedSelector(selectUserData);
  const dispatch = useTypedDispatch();

  const openActivity = () => {
    dispatch(toggleActivity(true));
  };

  return (
    <header className="header">
      <div className="container header__container">
        <h2 className="header__hello">
          {hello
            ? `Welcome, ${user ? user.firstName : 'Guest'} 👋`
            : typeof title === 'function'
            ? title()
            : title}
        </h2>
        <div className="header__bar">
          <div className="header__controls">
            <button className="header__controls-btn active" onClick={openActivity}>
              <div className="header__controls-btn-wrap">
                <Notification />
              </div>
            </button>
            <button className="header__controls-btn" >
              <div className="header__controls-btn-wrap">
                <Settings />
              </div>
            </button>
          </div>
          <div className="header__user">
            <NavLink to={routes.profile.replace(":id", "me")} className="header__user-image">
              {user && <img src={user.img} alt="avatar" />}
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
