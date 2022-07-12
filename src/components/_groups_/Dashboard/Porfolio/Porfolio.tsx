import icons from './icons';
import Block from '@components/Block/Block';
import { useTypedSelector } from '@hooks/useStore';
import { selectUserData } from '@store/features/user/userSlice'
import './Porfolio.scss';;

const Porfolio: React.FC = () => {
  const user = useTypedSelector(selectUserData);

  return (
    <Block className="dashboard-portfolio">
      <Block.Header>
        <Block.Title>Porfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="dashboard-portfolio__content">
        {user && <ul className="dashboard-portfolio__list">
          {Object.entries(user.socials).map(([type, link]) => {
            const Icon = icons[type];
            return Icon ? (
              <li className="dashboard-portfolio__item" key={type}>
                <a href={link} className={`icon-${type}`} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            ) : null;
          })}
        </ul>}
      </Block.Scrollable>
    </Block>
  );
};

export default Porfolio;
