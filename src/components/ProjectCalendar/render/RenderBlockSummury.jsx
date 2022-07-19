import React from 'react';
import clsx from 'clsx';
import { getProjectStats } from 'root/utils/comps/project';
import { NavLink } from 'react-router-dom';
import Members from 'ui/Members/Members';
import TimerIcon from 'ui/SVG/TimerIcon';
import MarkIcon from 'ui/SVG/MarkIcon';
import moment from 'moment';
import './RenderBlockSummury.scss';
import routes from 'root/router/routes';

const RenderBlockSummury = ({ cols, project, isOver }) => {
  const width = cols * 100 + '%';
  const { title, endDate } = project;
  const { progress, members } = getProjectStats(project);
  const href = routes.projectBoard.replace(":id", project.id)

  return (
    <NavLink to={href} className={clsx('project-block-sum', { over: isOver })} style={{ width }}>
      <ul className="project-block-sum__list">
        <div className="project-block-sum__col">
          <Members users={members} hideMore />
        </div>
        <div className="project-block-sum__col project-block-sum__col_time">
          <h4 className="project-block-sum__title">{title}</h4>
          <p className="project-block-sum__time">
            <TimerIcon />
            <span>{moment(endDate).format("DD MMM")}</span>
          </p>
        </div>
        <div className="project-block-sum__col project-block-sum__col_progress">
          { progress === 100 ? (
            <div className="project-block-sum__complete">
              <MarkIcon />
            </div>
          ): (
            <div className="project-block-sum__progress">{progress}%</div>
          )}
        </div>
      </ul>
    </NavLink>
  );
};

export default RenderBlockSummury;
