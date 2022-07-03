import React from 'react';
import PenIcon from '@ui/SVG/PenIcon';

const ActiveProjectsCard = ({ card, name, tasks, hours }) => {
  return (
    <div className="active-projects-card">
      {card && card({ className: "active-projects-card__back" })}
      <div className="active-projects-card__content">
        <header className="active-projects-card__header">
          <h3 className="active-projects-card__name">{name}</h3>
          <button className="active-projects-card__edit">
            <PenIcon />
          </button>
        </header>
        <ul className="active-projects-card__stats">
          <li className="active-projects-card__stats-item active">
            <p className="active-projects-card__stats-name">Task</p>
            <h5 className="active-projects-card__stats-value">{tasks}</h5>
          </li>
          <li className="active-projects-card__stats-item">
            <p className="active-projects-card__stats-name">Hours</p>
            <h5 className="active-projects-card__stats-value">{hours}</h5>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ActiveProjectsCard;