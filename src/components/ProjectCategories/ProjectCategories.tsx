import React from 'react';
import ProjectCategoriesItem from './ProjectCategoriesItem';
import './ProjectCategories.scss';

const ProjectCategories = ({ projects }: any) => {
  const maxWidth = 100 / projects.length + '%';
  return (
    <div className="project-categories">
      <ul className="project-categories__list">
        {Object.entries(projects).map(([projectName, count]) => (
          <ProjectCategoriesItem
            key={projectName}
            title={projectName}
            count={count}
            maxWidth={maxWidth}
          />
        ))}
      </ul>
    </div>
  );
};

export default ProjectCategories;
