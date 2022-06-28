import React from 'react';
import Block from '@components/Block/Block';
import portfolioData from '@/mockup/portfolio';
import PortfolioItem from './PortfolioItem';
import './Portfolio.scss';

const Portfolio = (props = {}) => {
  return (
    <Block {...props} className="portfolio">
      <Block.Header>
        <Block.Title>Portfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="portfolio__content" component="ul">
        {portfolioData.map(PortfolioItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Portfolio;
