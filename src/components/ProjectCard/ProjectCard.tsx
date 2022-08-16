import React from 'react';
import clsx from 'clsx';
import { IProject } from 'types/Project';
import ProgressBar from 'ui/Progress/Progress';
import BookIcon from 'ui/SVG/BookIcon';
import PenIcon from 'ui/SVG/PenIcon';
import { getProjectData } from 'utils/comps/project';
import './ProjectCard.scss';

interface ProjectCardProps {
  className?: string;
  variant?: 'row' | 'block';
  project: IProject;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ className, variant, project }) => {
  const { hours, all_contributors, progress } = getProjectData(project);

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
          <li className={clsx('project-card__info-item --item-task --active')}>
            <h5 className="project-card__info-name">Task</h5>
            <p className="project-card__info-value">
              <span>{all_contributors.length}</span>
            </p>
          </li>
          <li className="project-card__info-item --item-hours">
            <h5 className="project-card__info-name">Hours</h5>
            <p className="project-card__info-value">
              <span>{hours}</span>
            </p>
          </li>
          <li className="project-card__info-item --item-progress">
            <h5 className="project-card__info-name">Progect Progress</h5>
            <div className="project-card__progress">
              <strong className="project-card__progress-value">
                {progress.toFixed(0)}%
              </strong>
              <ProgressBar
                className="project-card__progress-bar"
                percent={+progress.toFixed(0)}
              />
            </div>
          </li>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
