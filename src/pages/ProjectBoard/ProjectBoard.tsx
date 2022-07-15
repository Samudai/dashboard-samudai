import { useTypedSelector } from '@hooks/useStore';
import { selectProjectById } from '@store/features/projects/projectsSlice';
import RouteHeader from '@ui/RouteHeader/RouteHeader';
import Button from '@ui/Button/Button';
import PlusIcon from '@ui/SVG/PlusIcon';
import Header from '@components/Header/Header';
import Board from '@components/Board/Board';
import { NavLink, useParams } from 'react-router-dom';
import routes from '@/router/routes';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import './ProjectBoard.scss';

const ProjectBoard = () => {
  const { id } = useParams();
  const project = useTypedSelector(selectProjectById(Number(id)));

  return (
    <div className="page-pb">
      <Header title="DAO Projects 👋" />
      <div className="page-pb__content">
        <div className="container page-pb__container">
          <RouteHeader className="page-pb__header" title={project?.title || ''}>
            <NavLink to={routes.projectSummary} className="page-pb__back">
              <div className="page-pb__back-icon">
                <ArrowLeft />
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
        <div className="container page-pb__body">{project && <Board project={project} />}</div>
      </div>
    </div>
  );
};

export default ProjectBoard;
