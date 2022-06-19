import React from 'react';
import ProjectsSVG from '@ui/SVG/groups/ProjectsSVG';
import Progress from '@ui/Progress/Progress';

const ProjectsItem = ({ idx, name, start_date, end_date, progress, icon, color }) => {
  return (
    <li className="projects-item" key={idx}>
      <div className="projects-item__col projects-item__col_name">
        <ProjectsSVG className="projects-item__svg" icon={icon} strokeColor={color} />
        <h4 className="projects-item__name">{name}</h4>
      </div>
      <div className="projects-item__col projects-item__col_start-date">
        <p className="projects-item__date">{start_date}</p>
      </div>
      <div className="projects-item__col projects-item__col_end-date">
        <div className="projects-item__date">{end_date}</div>
      </div>
      <div className="projects-item__col projects-item__col_progress">
        <p className="projects-item__number">{progress}</p>
        <Progress className="projects-item__progress" color={color} percent={progress} />
      </div>
    </li>
  );
};

export default ProjectsItem;
