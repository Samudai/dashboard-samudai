import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import portfolioData from '@/mockup/portfolio';
import PortfolioItem from './PortfolioItem';
import './Portfolio.scss';

const Portfolio = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("portfolio", className)}>
      <Block.Header>
        <Block.Title>Portfolio</Block.Title>
      </Block.Header>
      <Block.Scrollable className="portfolio__content" component="ul">
        {portfolioData.map(PortfolioItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default Portfolio;