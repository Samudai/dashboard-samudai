import clsx from 'clsx';
import { useTypedSelector } from 'hooks/useStore';
import { selectUserData } from 'store/features/user/slice';
import icons from './icons';
import './Socials.scss';

interface SocialsProps {
  className?: string;
}

const Socials: React.FC<SocialsProps> = ({ className }) => {
  const user = useTypedSelector(selectUserData);
  return user && (
    <div className={clsx('socials', className)}>
      <ul className="socials__list">
        {Object.entries(user.socials).map(([type, link]) => {
          const Icon = icons[type];
          return (
            <li className="socials__item" key={type}>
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
export default Socials;
