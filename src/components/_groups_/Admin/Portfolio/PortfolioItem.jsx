import React from 'react';
import PortfolioSVG from '@ui/SVG/groups/PortfolioSVG';

const PortfolioItem = ({ idx, icon, title }) => {
  return (
    <li className="portfolio-item" key={idx}>
      <div className="portfolio-item__wrapper">
        <PortfolioSVG className="portfolio-item__icon" icon={icon} />
        <h4 className="portfolio-item__title">{title}</h4>
      </div>
    </li>
  );
};

export default PortfolioItem;
