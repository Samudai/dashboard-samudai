import { memo, useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import clsx from 'clsx';
import routes from 'root/router/routes';
import {
  changeProfilePicture,
  changeStreamId,
  changeUserName,
  selectActiveDao,
  selectProfilePicture,
} from 'store/features/common/slice';
import { selectUserData } from 'store/features/user/slice';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Logout from 'ui/SVG/Logout';
import Notification from 'ui/SVG/Notification';
import Settings from 'ui/SVG/Settings';
import { getMemberId } from 'utils/utils';
import styles from './Header.module.scss';

interface HeaderProps {
  className?: string;
  title?: string | (() => JSX.Element);
  hello?: boolean;
}

const Header: React.FC<HeaderProps> = memo(({ title, className, hello }) => {
  const [fetchUserProfile] = useGetMemberByIdMutation();
  const [userName, setUserName] = useState<string>('');
  const dispatch = useTypedDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const id = parsedData.member_id;
    fetchUserProfile({
      member: {
        type: 'member_id',
        value: id,
      },
    })
      .unwrap()
      .then((res) => {
        setUserName(res.data?.member?.name || '');
        dispatch(
          changeProfilePicture({
            profilePicture: res.data?.member?.profile_picture || '',
          })
        );
        dispatch(
          changeStreamId({
            streamId: res.data?.member?.ceramic_stream || '',
          })
        );
        dispatch(
          changeUserName({
            userName: res.data?.member?.username || '',
          })
        );
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const user = useTypedSelector(selectUserData);
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const profilePicture = useTypedSelector(selectProfilePicture);
  const handleLogout = () => {
    localStorage.clear();
    navigate('/signup');
  };
  return (
    <header className={clsx(styles.root, className)}>
      <div className={`container ${styles.container}`} data-role="header-container">
        <h2 className={styles.hello}>
          {hello
            ? `Welcome, ${userName} 👋`
            : typeof title === 'function'
            ? title()
            : title}
        </h2>
        <div className={styles.bar}>
          <div className={styles.control}>
            <NavLink
              className={clsx(styles.controlBtn, styles.controlBtnActive)}
              to={'/' + daoid + routes.notifications}
            >
              <div className={styles.controlBtnWrap}>
                <Notification />
              </div>
            </NavLink>
            <NavLink
              to={'/' + activeDao + '/settings/access-managment'}
              className={styles.controlBtn}
            >
              <div className={styles.controlBtnWrap}>
                <Settings />
              </div>
            </NavLink>
          </div>
          <div className={styles.user}>
            <NavLink
              to={routes.profile.replace(':memberid', getMemberId())}
              className={styles.userImg}
            >
              <img src={profilePicture} alt="avatar" />
            </NavLink>
          </div>
          <div
            className={styles.logout}
            onClick={handleLogout}
            style={{ height: '20px' }}
          >
            <Logout />
          </div>
        </div>
      </div>
    </header>
  );
});

export default Header;
