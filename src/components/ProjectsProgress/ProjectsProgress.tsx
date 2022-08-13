import React from 'react';
import ProjectsProgressItem from './ProjectsProgressItem';
import './ProjectsProgress.scss';

const ProjectsProgress = ({ projects }: any) => {
  const maxWidth = 100 / projects.length + '%';
  return (
    <div className="projects-progress">
      <ul className="projects-progress__list">
        {Object.entries(projects).map(([projectName, count]) => (
          <ProjectsProgressItem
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

export default ProjectsProgress;
