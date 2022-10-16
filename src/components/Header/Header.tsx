import { memo, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import clsx from 'clsx';
import routes from 'root/router/routes';
import {
  changeProfilePicture,
  changeStreamId,
  changeUserName,
  selectProfilePicture,
} from 'store/features/common/slice';
import { selectUserData } from 'store/features/user/slice';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Notification from 'ui/SVG/Notification';
import Settings from 'ui/SVG/Settings';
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
  const profilePicture = useTypedSelector(selectProfilePicture);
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
              to={routes.notifications + '/' + daoid}
            >
              <div className={styles.controlBtnWrap}>
                <Notification />
              </div>
            </NavLink>
            <NavLink
              to={'/settings/' + daoid + '/access-managment'}
              className={styles.controlBtn}
            >
              <div className={styles.controlBtnWrap}>
                <Settings />
              </div>
            </NavLink>
          </div>
          <div className={styles.user}>
            <NavLink
              to={routes.profile.replace(':daoid', daoid!)}
              className={styles.userImg}
            >
              <img src={profilePicture} alt="avatar" />
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
});

export default Header;
