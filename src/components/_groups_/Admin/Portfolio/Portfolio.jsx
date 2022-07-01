import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import PortfolioItem from './PortfolioItem';
import { $get } from '@/http/$axios';
import './Portfolio.scss';

const Portfolio = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchItems = async () => {
    const { data } = await $get('./mockup/portfolio.json');
    setData(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <Block {...props} className="portfolio">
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
