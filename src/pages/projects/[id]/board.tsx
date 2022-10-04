import React, { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import { selectActiveDao } from 'store/features/common/slice';
import { selectPopups, taskAddToggle } from 'store/features/popup/slice';
import { selectProjectById } from 'store/features/projects/slice';
import {
  useGetProjectByIdQuery,
  useGetTasksByProjectIdQuery,
} from 'store/services/projects/totalProjects';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import TaskAddColumn from 'components/@popups/TaskAdd/TaskAddColumn';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Board from 'components/Board/Board';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { KanbanHelper } from 'utils/helpers/KanbanHelper';
import 'styles/pages/projects-board.scss';

// import './ProjectsBoard.scss';

const ProjectsBoard = () => {
  const { id } = useParams();
  const newColumn = usePopup();
  const [project, setProject] = useState<ProjectResponse | null>(null);
  const { data: projectData, isSuccess: projectSuccess } = useGetProjectByIdQuery(id!);
  const { data: taskData, isSuccess: taskSuccess } = useGetTasksByProjectIdQuery(id!);
  const activeDAO = useTypedSelector(selectActiveDao);
  const { taskAdd } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleTaskAdd = (status: number) => {
    dispatch(taskAddToggle(status));
  };

  // const handleTaskAddClose = () => {
  //   dispatch(taskAddToggle(null));
  // };

  useEffect(() => {
    if (projectSuccess && taskSuccess) {
      const val = { ...projectData?.data?.project };
      val.tasks = taskData?.data;
      console.log(projectData, taskData);
      setProject(val);
    }
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO, projectData, taskData]);

  return (
    <div className="page-pb">
      <Header title="DAO Projects 👋" />
      <div className="page-pb__content">
        <div className="container page-pb__container">
          <RouteHeader className="page-pb__header" title={project?.title || ''}>
            <div className="page-pb__header-icon">
              <img src={'/img/icons/moon.png'} alt="icon" />
            </div>
            <NavLink to="/projects" className="page-pb__back">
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
            <div style={{ marginLeft: '60%' }}>
              <Button
                className="page-pb__header-btn"
                color="green"
                onClick={newColumn.open}
              >
                <PlusIcon />
                <span>Add New Column</span>
              </Button>
            </div>
            <a
              href="https://github.com/apps/samudai-dev/installations/new?state=test"
              target="_blank"
              rel="noreferrer"
            >
              <Button className="page-pb__header-btn" color="orange" onClick={() => {}}>
                <PlusIcon />
                <span>GitHub</span>
              </Button>
            </a>
            <Button
              className="page-pb__header-btn"
              color="orange"
              onClick={() => handleTaskAdd(Number(project?.project_id))}
            >
              <PlusIcon />
              <span>New Task</span>
            </Button>
          </div>
        </div>
        <div className="container page-pb__body">
          {project && <Board project={project} />}
        </div>
      </div>
      <PopupBox active={newColumn.active} onClose={newColumn.close}>
        <TaskAddColumn
          close={newColumn.close}
          status={KanbanHelper.getListItems(project!)}
          id={project?.project_id!}
        />
      </PopupBox>
      {/* <PopupBox active={taskAdd !== null} onClose={handleTaskAddClose}>
        <TaskAdd close={handleTaskAddClose}/>
      </PopupBox> */}
    </div>
  );
};

export default ProjectsBoard;
