import { NavLink } from 'react-router-dom';
import { useTypedSelector } from '@hooks/useStore';
import { selectUserData } from '@store/features/user/userSlice';
import routes from '@/router/routes';
import Settings from '@ui/SVG/Settings';
import Notification from '@ui/SVG/Notification';
import './Header.scss';

interface HeaderProps {
  title?: string | (() => JSX.Element);
  hello?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, hello }) => {
  const user = useTypedSelector(selectUserData);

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
            <button className="header__controls-btn active">
              <div className="header__controls-btn-wrap">
                <Notification />
              </div>
            </button>
            <button className="header__controls-btn">
              <div className="header__controls-btn-wrap">
                <Settings />
              </div>
            </button>
          </div>
          <div className="header__user">
            <NavLink to={routes.daoActivity} className="header__user-image">
              {user && <img src={user.img} alt="avatar" />}
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
