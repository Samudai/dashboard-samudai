import React from 'react';
import Progress from 'ui/Progress/Progress';
import RoundBorder from 'ui/RoundBorder/RoundBorder';

const ProjectsItem = ({
  idx,
  name,
  start_date,
  end_date,
  progress,
  icon,
}: any) => {
  return (
    <li className="projects-item" key={idx}>
      <div className="projects-item__col projects-item__col_name">
        <div className="projects-item__icon">
          <RoundBorder />
          <img src={icon} alt="icon" />
        </div>
        <h4 className="projects-item__name">{name}</h4>
      </div>
      <div className="projects-item__col projects-item__col_start-date">
        <p className="projects-item__date">{start_date}</p>
      </div>
      <div className="projects-item__col projects-item__col_end-date">
        <div className="projects-item__date">{end_date}</div>
      </div>
      <div className="projects-item__col projects-item__col_progress">
        <p className="projects-item__number">{progress}%</p>
        <Progress className="projects-item__progress" percent={progress} />
      </div>
    </li>
  );
};

export default ProjectsItem;
