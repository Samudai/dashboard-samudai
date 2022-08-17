import React from 'react';
import { TaskStatus } from 'root/@types/Project';
import { ProjectAPI } from 'root/api/ProjectAPI';
import ProjectsProgressItem from './ProjectsProgressItem';
import './ProjectsProgress.scss';

interface ProjectsProgressProps {
  statistic: ReturnType<typeof ProjectAPI.countStatusesAll>;
}

const replaceName = (status: string) => {
  return (
    {
      [TaskStatus.NOT_STARTED]: 'To-Do',
      [TaskStatus.IN_WORK]: 'In Progress',
      [TaskStatus.REVIEW]: 'On Approval',
    }[status] || status
  );
};

const ProjectsProgress: React.FC<ProjectsProgressProps> = ({ statistic }) => {
  const items = Object.entries(statistic);

  return (
    <div className="projects-progress">
      <ul className="projects-progress__list">
        {items.map(([projectName, count]) => (
          <ProjectsProgressItem
            key={projectName}
            title={replaceName(projectName)}
            count={count}
          />
        ))}
      </ul>
    </div>
  );
};

export default ProjectsProgress;
