import React from 'react';
import { getTotalProjectData } from 'utils/comps/project';
import ProjectsProgressItem from './ProjectsProgressItem';
import './ProjectsProgress.scss';

interface ProjectsProgressProps {
  statistic: ReturnType<typeof getTotalProjectData>;
}

const ProjectsProgress: React.FC<ProjectsProgressProps> = ({ statistic }) => {
  const items = Object.entries(statistic.status_group);

  return (
    <div className="projects-progress">
      <ul className="projects-progress__list">
        {items.map(([projectName, count]) => (
          <ProjectsProgressItem 
            key={projectName} 
            title={projectName} 
            count={count} 
          />
        ))}
      </ul>
    </div>
  );
};

export default ProjectsProgress;
