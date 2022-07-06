import React from 'react';
import BorderCard from '@ui/SVG/BorderCard';
import ProjectCategoriesItem from './ProjectCategoriesItem';
import './ProjectCategories.scss';

const ProjectCategories = ({ projects }) => {
  const maxWidth = 100 / projects.length + '%';
  return (
    <div className="project-categories">
      <ul className="project-categories__list">
        {projects.map((project) => (
          <ProjectCategoriesItem
            key={project.id}
            title={project.title}
            count={project.items.length}
            maxWidth={maxWidth}
          />
        ))}
      </ul>
    </div>
  );
};

export default ProjectCategories;
