import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import ProjectCardsItem from './ProjectCardsItem';
import './ProjectCards.scss';
import { useTypedDispatch } from 'hooks/useStore';
import { toggleNewProject } from 'store/features/popup/slice';

const ProjectCards = ({ projects }: { projects: any[] }) => {
  const dispatch = useTypedDispatch();

  const onNewProject = () => {
    dispatch(toggleNewProject(true));
  };

  return (
    <div className="project-cards">
      <header className="project-cards__header">
        <Button className="project-cards__btn-new" color="green" onClick={onNewProject}>
          <PlusIcon />
          <span>New Project</span>
        </Button>
        <NavLink to="#" className="project-cards__btn-view">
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
