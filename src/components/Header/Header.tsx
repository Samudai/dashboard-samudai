import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import routes from 'root/router/routes';
import { selectUserData } from 'store/features/user/slice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import Activity from 'components/@popups/Activity/Activity';
import Notification from 'ui/SVG/Notification';
import Settings from 'ui/SVG/Settings';
import './Header.scss';
import { memo } from 'react';

interface HeaderProps {
  className?: string;
  title?: string | (() => JSX.Element);
  hello?: boolean;
}

const Header: React.FC<HeaderProps> = memo(({ title, className, hello }) => {
  const user = useTypedSelector(selectUserData);
  const { activePopup, handlePopupToggle } = usePopup();

  return (
    <header className={clsx('header', className)}>
      <div className="container header__container">
        <h2 className="header__hello">
          {hello
            ? `Welcome, ${user ? user.first_name : 'Guest'} 👋`
            : typeof title === 'function'
            ? title()
            : title}
        </h2>
        <div className="header__bar">
          <div className="header__controls">
            <NavLink className="header__controls-btn active" to={routes.notifications}>
              <div className="header__controls-btn-wrap">
                <Notification />
              </div>
            </NavLink>
            <button className="header__controls-btn">
              <div className="header__controls-btn-wrap">
                <Settings />
              </div>
            </button>
          </div>
          <div className="header__user">
            <NavLink
              to={routes.profile.replace(':id', 'me')}
              className="header__user-image"
            >
              {user && <img src={user.avatar} alt="avatar" />}
            </NavLink>
          </div>
        </div>
        <Activity active={activePopup} onClose={handlePopupToggle} />
      </div>
    </header>
  );
});

export default Header;
