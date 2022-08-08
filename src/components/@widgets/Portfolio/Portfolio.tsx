import { useEffect, useState } from 'react';
import PortfolioSkeleton from './partials/PortfolioSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import PortfolioItem from './PortfolioItem';
import './Portfolio.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Portfolio: React.FC = () => {
  const [data, setData] = useState<any>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any>('/mockup/portfolio.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="portfolio">
      <Block.Header>
        <Block.Title>Portfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="portfolio__content"
          component="ul"
          skeleton={<PortfolioSkeleton />}
          loading={loading}
        >
          {data.map(PortfolioItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Portfolio;
