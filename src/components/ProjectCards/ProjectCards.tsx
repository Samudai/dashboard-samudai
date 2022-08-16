import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { IProject } from 'types/Project';
import { toggleNewProject } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import ProjectCard from 'components/ProjectCard/ProjectCard';
import Button from 'ui/Button/Button';
import LayoutGridIcon from 'ui/SVG/LayoutGridIcon';
import LayoutRowIcon from 'ui/SVG/LayoutRowIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import './ProjectCards.scss';

enum LayoutType {
  BLOCKS,
  ROWS,
}

interface ProjectCardsProps {
  projects: IProject[];
}

const ProjectCards: React.FC<ProjectCardsProps> = ({ projects }) => {
  const [cardLayout, setCardLayout] = useState<LayoutType>(LayoutType.BLOCKS);
  const [maxView, setMaxView] = useState<number>(3);
  const dispatch = useTypedDispatch();

  const handleShowMore = () => {
    setMaxView(maxView === 3 ? projects.length : 3);
  };

  const handleNewProject = () => {
    dispatch(toggleNewProject(true));
  };

  const handleChangeCardLayout = (layout: LayoutType) => {
    setCardLayout(layout);
  };

  const variant = cardLayout === LayoutType.ROWS ? 'row' : 'block';

  return (
    <div className="project-cards">
      <header className="project-cards__header">
        <div className="project-cards__header-nav">
          <button
            className={clsx('project-cards__layout-btn', {
              '--active': cardLayout === LayoutType.ROWS,
            })}
            onClick={() => handleChangeCardLayout(LayoutType.ROWS)}
          >
            <LayoutRowIcon />
          </button>
          <button
            className={clsx('project-cards__layout-btn', {
              '--active': cardLayout === LayoutType.BLOCKS,
            })}
            onClick={() => handleChangeCardLayout(LayoutType.BLOCKS)}
          >
            <LayoutGridIcon />
          </button>
        </div>
        <div className="project-cards__header-nav">
          <NavLink to="#" className="project-cards__btn-view" onClick={handleShowMore}>
            <span>{maxView === 3 ? 'View All' : 'Show Less'}</span>
          </NavLink>
          <Button
            className="project-cards__btn-new"
            color="green"
            onClick={handleNewProject}
          >
            <PlusIcon />
            <span>New Project</span>
          </Button>
          <Button className="project-cards__btn-import" color="orange">
            <PlusIcon />
            <span>Import project</span>
          </Button>
        </div>
      </header>
      <div className="project-card__body">
        <ul className={clsx('projects-card__list', `--${variant}`)}>
          {projects.slice(0, maxView).map((project, id) => (
            <ProjectCard
              className="projects-card__card"
              variant={variant}
              project={project}
              key={id}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCards;
