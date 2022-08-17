import React from 'react';
import clsx from 'clsx';
import { IProject, ProjectVisibilty } from 'types/Project';
import { ProjectAPI } from 'root/api/ProjectAPI';
import ProgressBar from 'ui/Progress/Progress';
import BookIcon from 'ui/SVG/BookIcon';
import LockIcon from 'ui/SVG/LockIcon';
import PenIcon from 'ui/SVG/PenIcon';
import './ProjectCard.scss';
import TextOverflow from 'ui/TextOverflow/TextOverflow';

interface ProjectCardProps {
  className?: string;
  variant?: 'row' | 'block';
  project: IProject;
  visibility?: ProjectVisibilty;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  className,
  project,
  variant = 'block',
  visibility = ProjectVisibilty.PUBLIC,
}) => {
  const contributors = ProjectAPI.getContributorsAll(project);
  const progress = ProjectAPI.getProgress(project);
  const hours = ProjectAPI.getHours(project);

  const isPrivate = visibility === ProjectVisibilty.MEMBER;

  return (
    <div className={clsx('project-card', `--${variant}`, className)}>
      <div className="project-card__wrapper">
        {isPrivate && (
          <div className="project-card__header">
            <h4 className="project-card__header-name --no-mg">DAO name</h4>
            <div className="project-card__lock">
              <LockIcon />
            </div>
          </div>
        )}
        {!isPrivate && (
          <div className="project-card__header">
            <div className="project-card__header-left">
              <BookIcon className="project-card__header-icon" />
              <TextOverflow className="project-card__header-name">{project.title}</TextOverflow>
            </div>
            <button className="project-card__btn">
              <PenIcon />
            </button>
          </div>
        )}

        <div className="project-card__info">
          <li className={clsx('project-card__info-item --item-task --active')}>
            <h5 className="project-card__info-name">Task</h5>
            <p className="project-card__info-value">
              <span>{contributors.length}</span>
            </p>
          </li>
          <li className="project-card__info-item --item-hours">
            <h5 className="project-card__info-name">Hours</h5>
            <p className="project-card__info-value">
              <span>{hours}</span>
            </p>
          </li>
          {!isPrivate && (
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
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
