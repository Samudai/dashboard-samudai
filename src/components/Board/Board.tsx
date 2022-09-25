import React, { useState } from 'react';
import { DragDropContext, DropResult, Droppable } from 'react-beautiful-dnd';
import { IProject, TaskStatus } from 'utils/types/Project';
import { selectPopups, taskAddToggle } from 'store/features/popup/slice';
import { updateItem } from 'store/features/projects/slice';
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
  project: IProject;
}

const Board: React.FC<BoardProps> = ({ project }) => {
  const { taskAdd } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();
  const tasks = KanbanHelper.getListItems(project.tasks);
  const [detailsId, setDetailsId] = useState(project.tasks[0].id);
  const taskDetails = usePopup();

  const handleDragEnd = (dropResult: DropResult) => {
    const newItem = KanbanHelper.insertItem(tasks, dropResult);
    if (newItem) {
      dispatch(
        updateItem({
          project_id: project.id,
          task: newItem,
        })
      );
    }
  };

  const handleClickDetails = (id: string) => {
    setDetailsId(id);
    taskDetails.open();
  };

  const handleTaskAdd = (status: TaskStatus) => {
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
                        <button
                          className={styles.headBtn}
                          onClick={() => handleTaskAdd(col.name)}
                        >
                          <PlusIcon />
                        </button>
                      </header>
                      <div className={styles.cards}>
                        {col.items.map((item, idx) => (
                          <BoardCard
                            className={styles.item}
                            item={item}
                            index={idx}
                            key={item.id}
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
          task={project.tasks.find((task) => task.id === detailsId)}
        />
      </PopupBox>
      <PopupBox active={taskAdd !== null} onClose={handleTaskAddClose}>
        <TaskAdd />
      </PopupBox>
    </React.Fragment>
  );
};

export default Board;
