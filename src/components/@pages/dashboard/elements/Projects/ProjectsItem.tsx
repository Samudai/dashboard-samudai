import React from 'react';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { IProject } from 'root/@types/Project';
import Progress from 'ui/Progress/Progress';
import RoundBorder from 'ui/RoundBorder/RoundBorder';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';

const ProjectsItem: React.FC<{ project: ProjectResponse }> = ({ project }) => {
  // const { progress } = ProjectHelper.getStatistics(project);

  const startDate = dayjs(project.start_date).format('MMM D, YYYY');
  const endDate = dayjs(project.end_date).format('MMM D, YYYY');

  return (
    <li className="projects-item">
      <div className="projects-item__col projects-item__col_name">
        <div className="projects-item__icon">
          <RoundBorder />
          {/* <img src={''} alt="icon" /> */}
        </div>
        <h4 className="projects-item__name">{project.title}</h4>
      </div>
      <div className="projects-item__col projects-item__col_start-date">
        <p className="projects-item__date">{startDate}</p>
      </div>
      <div className="projects-item__col projects-item__col_end-date">
        <div className="projects-item__date">{endDate}</div>
      </div>
      {/* <div className="projects-item__col projects-item__col_progress">
        <Progress className="projects-item__progress" percent={+progress.toFixed(0)} />
      </div> */}
    </li>
  );
};

export default ProjectsItem;
