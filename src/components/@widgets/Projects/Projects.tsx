import { useEffect, useState } from 'react';
import ProjectsSkeleton from './partials/ProjectsSkeleton';
import axios from 'axios';
import clsx from 'clsx';
import useRequest from 'hooks/useRequest';
import ProjectsItem from './ProjectsItem';
import { ProjectStatuses } from './types';
import './Projects.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Projects: React.FC = () => {
  const [type, setType] = useState<ProjectStatuses>(ProjectStatuses.Progress);
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function (
    type: ProjectStatuses
  ) {
    const { data } = await axios.get('/mockup/projects.json');
    setData(data[type]);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData(type);
  }, [type]);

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
          disabled={loading && type !== ProjectStatuses.Progress}
          onClick={setType.bind(null, ProjectStatuses.Progress)}
        >
          On Progress
        </button>
        <button
          className={clsx('projects__tabs-btn', {
            active: type === ProjectStatuses.Upcoming,
          })}
          disabled={loading && type !== ProjectStatuses.Upcoming}
          onClick={setType.bind(null, ProjectStatuses.Upcoming)}
        >
          Upcoming
        </button>
      </div>
      <Block.Scrollable>
        <Skeleton
          className="projects__list"
          component="ul"
          loading={loading}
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
          {data.map(ProjectsItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Projects;
