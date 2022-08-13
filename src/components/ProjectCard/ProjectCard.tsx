import React from 'react';
import clsx from 'clsx';
import ProgressBar from 'ui/Progress/Progress';
import BookIcon from 'ui/SVG/BookIcon';
import PenIcon from 'ui/SVG/PenIcon';
import { getProjectStats } from 'utils/comps/project';
import './ProjectCard.scss';

// interface ProjectCardsProps {
//   className?: string;
//   variant?: "row" | "block";
// }

const ProjectCard: React.FC<any> = ({ className, variant, project }) => {
  const { comments, members, progress } = getProjectStats(project);
  return (
    <div className={clsx('project-card', `--${variant}`, className)}>
      <div className="project-card__wrapper">
        <div className="project-card__header">
          <div className="project-card__header-left">
            <BookIcon className="project-card__header-icon" />
            <h4 className="project-card__header-name">{project.title}</h4>
          </div>
          <button className="project-card__btn">
            <PenIcon />
          </button>
        </div>
        <div className="project-card__info">
          <li
            className={clsx(
              'project-card__info-item --item-task',
              project.id === 0 && '--active'
            )}
          >
            <h5 className="project-card__info-name">Task</h5>
            <p className="project-card__info-value">
              <span>{members.length}</span>
            </p>
          </li>
          <li className="project-card__info-item --item-hours">
            <h5 className="project-card__info-name">Hours</h5>
            <p className="project-card__info-value">
              <span>{comments}</span>
            </p>
          </li>
          <li className="project-card__info-item --item-progress">
            <h5 className="project-card__info-name">Progect Progress</h5>
            <div className="project-card__progress">
              <strong className="project-card__progress-value">{progress}%</strong>
              <ProgressBar className="project-card__progress-bar" percent={progress} />
            </div>
          </li>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
