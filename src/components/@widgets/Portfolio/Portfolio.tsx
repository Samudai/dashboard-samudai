import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import PortfolioItem from './PortfolioItem';
import './Portfolio.scss';

const Portfolio: React.FC = () => {
  const [data, setData] = useState<any>([]);

  const fetchItems = async () => {
    const { data } = await axios.get<any>('/mockup/portfolio.json');
    setData(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <Block className="portfolio">
      <Block.Header>
        <Block.Title>Portfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="portfolio__content" component="ul">
        {data.map(PortfolioItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Portfolio;
