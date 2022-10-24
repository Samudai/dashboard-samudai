import Block from 'components/Block/Block';
import Socials from 'components/Socials/Socials';
import '../styles/DaoSocials.scss';

interface IProps {
  social?: {
    type: string;
    url: string;
  }[];
}
const SocialPortfolio: React.FC<IProps> = ({ social }) => {
  return (
    <Block className="social-portfolio">
      <div style={{ marginTop: '0' }}>
        <Block.Scrollable className="social-portfolio__content">
          <div style={{ marginBottom: '30px' }}>
            <Block.Title>Socials</Block.Title>
          </div>
          <Socials social={social} />
        </Block.Scrollable>
      </div>
    </Block>
  );
};

export default SocialPortfolio;
