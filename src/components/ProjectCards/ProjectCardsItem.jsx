import React from 'react';
import { getProjectStats } from '@/scripts/utils/projects';
import ProgressBar from '@ui/Progress/Progress';
import PenIcon from '@ui/SVG/PenIcon';
import PeopleIcon from '@ui/SVG/PeopleIcon';
import CommentsIcon from '@ui/SVG/CommentsIcon';
import NotificationIcon from '@ui/SVG/Notification';

const ProjectCardsItem = ({ project }) => {
  const { members, progress, comments } = getProjectStats(project);
  return (
    <li className="project-cards-item">
      <div className="project-cards-item__wrapper">
        <div className="project-cards-item__header">
          <h4 className="project-cards-item__name">{project.title}</h4>
          <button className="project-cards-item__btn">
            <PenIcon />
          </button>
        </div>
        <h5 className="project-cards-item__progress-title">Progect Progress</h5>
        <div className="project-cards-item__progress">
          <p className="project-cards-item__progress-value">{progress}%</p>
          <ProgressBar percent={progress} />
        </div>
        <div className="project-cards-item__info">
          <button className="project-cards-item__info-item">
            <PeopleIcon className="project-cards-item__info-icon" />
            <p className="project-cards-item__info-value">{members.length}</p>
          </button>
          <button className="project-cards-item__info-item">
            <CommentsIcon className="project-cards-item__info-icon" />
            <p className="project-cards-item__info-value">{comments}</p>
          </button>
          <button className="project-cards-item__info-item active">
            <NotificationIcon className="project-cards-item__info-icon" />
          </button>
        </div>
      </div>
    </li>
  );
};

export default ProjectCardsItem;
