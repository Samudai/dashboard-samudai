import { selectUserData } from 'store/features/user/userSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import icons from './icons';
import './UserPortfolio.scss';

const UserPorfolio: React.FC = () => {
  const user = useTypedSelector(selectUserData);

  return (
    <Block className="user-portfolio">
      <Block.Header>
        <Block.Title>Porfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="user-portfolio__content">
        {user && (
          <ul className="user-portfolio__list">
            {Object.entries(user.socials).map(([type, link]) => {
              const Icon = icons[type];
              return Icon ? (
                <li className="user-portfolio__item" key={type}>
                  <a
                    href={link}
                    className={`icon-${type}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon />
                  </a>
                </li>
              ) : null;
            })}
          </ul>
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default UserPorfolio;
