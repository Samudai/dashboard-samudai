import Block from 'components/Block/Block';
import Socials from 'components/Socials/Socials';
import '../styles/SocialPortfolio.scss';

const SocialPortfolio: React.FC = (props) => {
  return (
    <Block className='social-portfolio'>
      <Block.Header>
        <Block.Title>
          Portfolio
        </Block.Title>
      </Block.Header>
      <Block.Scrollable className='social-portfolio__content'>
        <Socials />
      </Block.Scrollable>
    </Block>
  );
}

export default SocialPortfolio;