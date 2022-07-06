import React from 'react';
import { NavLink } from 'react-router-dom';
import routes from '@/router/routes.js';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import './ProjectCards.scss';
import ProjectCardsItem from './ProjectCardsItem';

const ProjectCards = ({ projects }) => {
  return (
    <div className="project-cards">
      <header className="project-cards__header">
        <Button className="project-cards__btn-new" color="green">
          <PlusIcon />
          <span>New Project</span>
        </Button>
        <NavLink to={routes.projectBoard} className="project-cards__btn-view">
          <span>View All</span>
        </NavLink>
      </header>
      <div className="project-card__body no-scrollbar">
        <ul className="projects-card__list">
          {projects.map((project, id) => (
            <ProjectCardsItem project={project} key={id} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCards;
