import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import routes from 'root/router/routes';
import { selectProfilePicture } from 'store/features/common/slice';
import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import Notification from 'ui/SVG/Notification';
import Settings from 'ui/SVG/Settings';
import styles from './Header.module.scss';

interface HeaderProps {
  className?: string;
  title?: string | (() => JSX.Element);
  hello?: boolean;
}

const Header: React.FC<HeaderProps> = memo(({ title, className, hello }) => {
  const user = useTypedSelector(selectUserData);
  const profilePicture = useTypedSelector(selectProfilePicture);
  return (
    <header className={clsx(styles.root, className)}>
      <div className={`container ${styles.container}`} data-role="header-container">
        <h2 className={styles.hello}>
          {hello
            ? `Welcome, ${user ? user.fullname.split(' ')[0] : 'Guest'} 👋`
            : typeof title === 'function'
            ? title()
            : title}
        </h2>
        <div className={styles.bar}>
          <div className={styles.control}>
            <NavLink
              className={clsx(styles.controlBtn, styles.controlBtnActive)}
              to={routes.notifications}
            >
              <div className={styles.controlBtnWrap}>
                <Notification />
              </div>
            </NavLink>
            <NavLink to="/settings" className={styles.controlBtn}>
              <div className={styles.controlBtnWrap}>
                <Settings />
              </div>
            </NavLink>
          </div>
          <div className={styles.user}>
            <NavLink to={routes.profile.replace(':id', 'me')} className={styles.userImg}>
              {user && <img src={profilePicture} alt="avatar" />}
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
});

export default Header;
