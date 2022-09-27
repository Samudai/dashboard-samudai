import React, { useEffect, useState } from 'react';
import { DragDropContext, DropResult, Droppable } from 'react-beautiful-dnd';
import { useParams, useSearchParams } from 'react-router-dom';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { IProject, TaskStatus } from 'root/@types/Project';
import { selectPopups, taskAddToggle } from 'store/features/popup/slice';
import { updateItem } from 'store/features/projects/slice';
import { getTaskByTaskIdResponse } from 'store/services/projects/model';
import {
  useGetProjectByIdQuery,
  useGetTaskDetailsQuery,
  useGetTasksByProjectIdQuery,
  useLazyGetTaskDetailsQuery,
  useLazyGetTasksByProjectIdQuery,
} from 'store/services/projects/totalProjects';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import TaskAdd from 'components/@popups/TaskAdd/TaskAdd';
import TaskDetails from 'components/@popups/TaskDetails/TaskDetails';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import BoardCard from 'components/Board/elements/BoardCard';
import PlusIcon from 'ui/SVG/PlusIcon';
import { KanbanHelper } from 'utils/helpers/KanbanHelper';
import styles from './styles/Board.module.scss';

interface BoardProps {
  project: ProjectResponse;
}

const Board: React.FC<BoardProps> = ({ project }) => {
  // const [project, setProject] = useState<ProjectResponse>(project1);
  const tasks = KanbanHelper.getListItems(project);
  const [detailsId, setDetailsId] = useState(project?.tasks?.[0]?.task_id);
  const taskDetails = usePopup();
  const { taskAdd } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  // useEffect(() => {
  //   if (project.tasks?.length === 0) {
  //     fetchTasks(project.project_id).then((res) => {
  //       setProject({ ...project, tasks: res.data?.data || [] });
  //     });
  //   }
  //   console.log('project:', project);
  // }, [project.project_id]);

  const handleDragEnd = (dropResult: DropResult) => {
    const oldIndex = dropResult.source.droppableId;
    const newItem = KanbanHelper.insertItem(tasks, dropResult);
    const colNew =
      newItem?.status !== oldIndex
        ? tasks.find((item) => (item.name === newItem?.status ? item.id : null))
        : null;
    console.log(colNew?.id);
    if (newItem) {
      // dispatch(
      //   updateItem({
      //     project_id: project.project_id,
      //     task: newItem,
      //   })
      // );
    }
  };

  const handleClickDetails = (id: string) => {
    setDetailsId(id);
    // console.log({ detailsId });
    taskDetails.open();
    // getTaskDetails(detailsId || '')
    //   .unwrap()
    //   .then((res) => setComments(res));
  };

  const handleTaskAdd = (status: number) => {
    dispatch(taskAddToggle(status));
  };

  const handleTaskAddClose = () => {
    dispatch(taskAddToggle(null));
  };

  return (
    <React.Fragment>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className={styles.root}>
          <div className={styles.container}>
            <div className={styles.workspace}>
              {tasks.map((col) => (
                <Droppable droppableId={col.name} key={col.name}>
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={styles.col}
                    >
                      <header className={styles.head}>
                        <h4 className={styles.headTitle}>{col.name}</h4>
                        <button className={styles.headBtn}>
                          <span style={{ color: 'white' }}>{col.items?.length}</span>
                        </button>
                      </header>
                      <div className={styles.cards}>
                        {col.items.map((item, idx) => (
                          <BoardCard
                            className={styles.item}
                            item={item}
                            index={idx}
                            key={item.task_id}
                            onClick={handleClickDetails}
                          />
                        ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </div>
        </div>
      </DragDropContext>
      <PopupBox
        active={taskDetails.active}
        onClose={taskDetails.close}
        className={styles.taskDetails}
      >
        <TaskDetails
          project={project}
          task={project?.tasks?.find((task) => task.task_id === detailsId)}
          status={KanbanHelper.getListItems(project)}
        />
      </PopupBox>
      <PopupBox active={taskAdd !== null} onClose={handleTaskAddClose}>
        <TaskAdd close={handleTaskAddClose} columns={tasks} />
      </PopupBox>
    </React.Fragment>
  );
};

export default Board;
