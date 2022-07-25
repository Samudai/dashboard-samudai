import clsx from 'clsx';
import { useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/userSlice';
import icons from './icons';
import './UserSocials.scss';

interface UserSocialsProps {
  className?: string;
}

const UserSocials: React.FC<UserSocialsProps> = ({ className }) => {
  const user = useTypedSelector(selectUserData);
  return user && (
    <div className={clsx('user-socials', className)}>
      <ul className="user-socials__list">
        {Object.entries(user.socials).map(([type, link]) => {
          const Icon = icons[type];
          return (
            <li className="user-socials__item" key={type}>
            <a
              href={link}
              className={`icon-${type}`}
              target="_blank"
              rel="noreferrer"
            >
              <Icon />
            </a>
              
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default UserSocials;
