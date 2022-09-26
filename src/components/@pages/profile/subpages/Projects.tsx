import React, { useEffect, useState } from 'react';
import AllProjects from '../elements/AllProjects';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { projectsList } from 'store/features/projects/projectSlice';
import { selectProjects } from 'store/features/projects/slice';
import { useGetProjectByMemberIdMutation } from 'store/services/projects/totalProjects';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import LastActiveProject from 'components/@pages/profile/elements/LastActiveProject';
import Board from 'components/Board/Board';
import TaskCalendar from 'components/TaskCalendar/TaskCalendar';
import { ProjectCard } from 'components/project';
import Button from 'ui/@buttons/Button/Button';
import Select from 'ui/@form/Select/Select';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import GridCalendarIcon from 'ui/SVG/GridCalendarIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import styles from '../styles/Projects.module.scss';

type viewType = {
  type: 'kanban' | 'calendar';
  icon: JSX.Element;
};

const defaultViews: Record<'Kanban' | 'Calendar', viewType> = {
  Kanban: { type: 'kanban', icon: <GridCalendarIcon /> },
  Calendar: { type: 'calendar', icon: <CalendarIcon /> },
};

const Projects: React.FC = () => {
  const [view, setView] = useState<viewType>(defaultViews.Kanban);
  const [showProjects, setShowProjects] = useState<boolean>(false);
  const [data, setData] = useState<ProjectResponse[]>([]);
  // const data = useTypedSelector((state) => state.projectsSlice);
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);
  const dispatch = useTypedDispatch();
  const localData = localStorage.getItem('signUp');
  const parsedData = !!localData && JSON.parse(localData);
  const member_id = !!parsedData && parsedData.member_id;

  const payload = {
    member_id: member_id,
    daos: [
      {
        dao_id: activeDAO,
        roles,
      },
    ],
  };
  const [getProjects, { data: getProjectsData, isSuccess }] =
    useGetProjectByMemberIdMutation();

  const fetchProjects = async () => {
    getProjects(payload)
      .unwrap()
      .then((res) => {
        setData(res?.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    fetchProjects();
    console.log('Dao Changed to', activeDAO);
  }, [activeDAO]);

  const handleClickType = (view: viewType) => {
    setView(view);
  };

  const handleShowProjects = () => {
    setShowProjects(!showProjects);
  };

  const project = data[0];

  if (!project) {
    return <h1>Loading...</h1>;
  }

  return (
    <React.Fragment>
      {/* Projecs */}
      <div className={styles.projects}>
        <div className={styles.projectsInfo}>
          <div className={styles.projectsInfoLeft}>
            <LastActiveProject project={project} />
          </div>
          <div className={styles.projectsInfoRight}>
            <AllProjects
              showProjects={showProjects}
              setShowProjects={handleShowProjects}
            />
          </div>
        </div>
        {showProjects && (
          <div className={styles.projectsContent}>
            <ul className={styles.projectsList}>
              {data.map((project) => (
                <ProjectCard
                  component="li"
                  key={project.project_id}
                  project={project}
                  className={styles.projectsListItem}
                  variant="row"
                  department
                  visibility={project.visibility}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
      {/* Calendar / Board */}
      <div
        className={clsx(styles.view, defaultViews.Calendar === view && styles.calendar)}
      >
        <RouteHeader title="Project Tasks" className={styles.header}>
          <Select className={styles.select} closeClickItem closeClickOuside>
            <Select.Button className={styles.selectBtn} arrow>
              <div className={styles.selectContent}>{view.icon}</div>
            </Select.Button>
            <Select.List className={styles.selectList}>
              {Object.values(defaultViews).map((item) => (
                <Select.Item
                  key={item.type}
                  disabled={item.type === view.type}
                  onClick={() => handleClickType(item)}
                >
                  <div className={styles.selectContent}>{item.icon}</div>
                </Select.Item>
              ))}
            </Select.List>
          </Select>
          {view === defaultViews.Kanban && (
            <Button className={styles.newTask}>
              <PlusIcon />
              <span>New Task</span>
            </Button>
          )}
        </RouteHeader>
        <div className={styles.calendars}>
          {view === defaultViews.Kanban && <Board project={project} />}
          {view === defaultViews.Calendar && (
            <TaskCalendar className={styles.taskCalendar} project={project} />
          )}
        </div>
      </div>
    </React.Fragment>
  );
};

export default Projects;
