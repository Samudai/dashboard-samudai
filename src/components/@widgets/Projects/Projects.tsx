import { useState } from 'react';
import ProjectsSkeleton from './partials/ProjectsSkeleton';
import clsx from 'clsx';
import ProjectsItem from './ProjectsItem';
import { ProjectStatuses } from './types';
import './Projects.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { useTypedSelector } from 'hooks/useStore';
import { selectProjects } from 'store/features/projects/slice';

const Projects: React.FC = () => {
  const { data, isLoading } = useTypedSelector(selectProjects);
  const [type, setType] = useState<ProjectStatuses>(ProjectStatuses.Progress);

  const media = { '< 400': 'small' };

  const isCompleted = ProjectStatuses.Completed === type;

  const items = data.filter(p => p.is_complete === isCompleted);

  return (
    <Block media={media} className="projects">
      <Block.Header>
        <Block.Title>Projects</Block.Title>
      </Block.Header>
      <div className="projects__tabs">
        <button
          className={clsx('projects__tabs-btn', {
            active: type === ProjectStatuses.Progress,
          })}
          disabled={isLoading && type !== ProjectStatuses.Progress}
          onClick={setType.bind(null, ProjectStatuses.Progress)}
        >
          On Progress
        </button>
        <button
          className={clsx('projects__tabs-btn', {
            active: type === ProjectStatuses.Completed,
          })}
          disabled={isLoading && type !== ProjectStatuses.Completed}
          onClick={setType.bind(null, ProjectStatuses.Completed)}
        >
          Completed
        </button>
      </div>
      <Block.Scrollable>
        <Skeleton
          className="projects__list"
          component="ul"
          loading={isLoading}
          skeleton={<ProjectsSkeleton />}
          afterStart={
            <>
              <li className="projects-item projects-item_title">
                <div className="projects-item__col projects-item__col_name">
                  <h5 className="projects-item__title">Project Name</h5>
                </div>
                <div className="projects-item__col projects-item__col_start-date">
                  <h5 className="projects-item__title">Start Date</h5>
                </div>
                <div className="projects-item__col projects-item__col_end-date">
                  <h5 className="projects-item__title">End Date</h5>
                </div>
                <div className="projects-item__col projects-item__col_progress">
                  <h5 className="projects-item__title">Project Progress</h5>
                </div>
              </li>
            </>
          }
        >
          {items.slice(0, 5).map(project => (
            <ProjectsItem 
              key={project.id}  
              project={project}
            />
          ))}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Projects;
