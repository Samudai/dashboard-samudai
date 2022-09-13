import { NavLink, useParams } from 'react-router-dom';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import React, { useEffect } from 'react';
import { selectActiveDao } from 'store/features/common/slice';
import { selectProjectById } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import Board from 'components/Board/Board';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import 'styles/pages/projects-board.scss';
import './ProjectsBoard.scss';

const ProjectsBoard = () => {
  const { id } = useParams();
  const project = useTypedSelector(selectProjectById(id || ''));
  const activeDAO = useTypedSelector(selectActiveDao);

  useEffect(() => {
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO]);

  return (
    <div className="page-pb">
      <Header title="DAO Projects 👋" />
      <div className="page-pb__content">
        <div className="container page-pb__container">
          <RouteHeader className="page-pb__header" title={project?.title || ''}>
            <div className="page-pb__header-icon">
              <img src={project?.icon} alt="icon" />
            </div>
            <NavLink
              to={replaceParam(routes.project, 'id', id || '')}
              className="page-pb__back"
            >
              <div className="page-pb__back-icon">
                <ArrowLeftIcon />
              </div>
              <span className="page-pb__back-title">Back to Project</span>
            </NavLink>
            <p className="page-pb__header-updated">Updated 6 min ago</p>
          </RouteHeader>
          <div className="page-pb__under-header">
            <div className="page-pb__urls">
              <span className="page-pb__urls-current">Project</span>
              <span className="page-pb__urls-current">{project?.title}</span>
              <span className="page-pb__urls-current">Tasks</span>
            </div>
            <Button className="page-pb__header-btn" color="orange">
              <PlusIcon />
              <span>New Task</span>
            </Button>
          </div>
        </div>
        <div className="container page-pb__body">
          {project && <Board project={project} />}
        </div>
      </div>
    </div>
  );
};

export default ProjectsBoard;
