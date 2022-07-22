import { useEffect, useState } from 'react';
import PortfolioSkeleton from './elements/PortfolioSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, Skeleton } from 'components';
import PortfolioItem from './PortfolioItem';
import './Portfolio.scss';

const Portfolio: React.FC = () => {
  const [data, setData] = useState<any>([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
