import React from 'react';
import dayjs from 'dayjs';
import { IProject } from 'root/@types/Project';
import Progress from 'ui/Progress/Progress';
import RoundBorder from 'ui/RoundBorder/RoundBorder';
import { getProjectData } from 'utils/comps/project';

const ProjectsItem: React.FC<{ project: IProject }> = ({ project }) => {
  const { progress } = getProjectData(project);

  const startDate = dayjs(project.start_date).format('MMM D, YYYY');
  const endDate = dayjs(project.end_date).format('MMM D, YYYY');

  console.log(
    startDate, project.start_date,
    endDate, project.end_date
  )

  return (
    <li className="projects-item">
      <div className="projects-item__col projects-item__col_name">
        <div className="projects-item__icon">
          <RoundBorder />
          {/* <img src={icon} alt="icon" /> */}
        </div>
        <h4 className="projects-item__name">{project.title}</h4>
      </div>
      <div className="projects-item__col projects-item__col_start-date">
        <p className="projects-item__date">{startDate}</p>
      </div>
      <div className="projects-item__col projects-item__col_end-date">
        <div className="projects-item__date">{endDate}</div>
      </div>
      <div className="projects-item__col projects-item__col_progress">
        <p className="projects-item__number">{progress.toFixed(0)}%</p>
        <Progress className="projects-item__progress" percent={+progress.toFixed(0)} />
      </div>
    </li>
  );
};

export default ProjectsItem;
