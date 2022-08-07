import React from 'react';
import ChartIcons from 'ui/SVG/chart';
import BorderCard from 'ui/SVG/BorderCard';

const ProjectCategoriesItem = ({ title, count, maxWidth }: any) => {
  return (
    <li className="project-categories-item" style={{ maxWidth }}>
      <BorderCard className="project-categories-item__border" />
      <div className="project-categories-item__wrapper">
        <div className="project-categories-item__content">
          <ChartIcons.FavoriteChart className="project-categories-item__icon" />
          <p className="project-categories-item__info">
            <strong>{count}</strong>
            <span>{title}</span>
          </p>
        </div>
      </div>
    </li>
  );
};

export default ProjectCategoriesItem;
