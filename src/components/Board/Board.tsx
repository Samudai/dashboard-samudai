import { useEffect } from 'react';
import PlusIcon from '@ui/SVG/PlusIcon';
import BoardCard from '@components/BoardCard/BoardCard';
import { Project } from '@store/features/projects/projectsTypes';
import { scrollToStart } from '@/utils/scrollToStart';
import { DragDropContext, Droppable, DropResult } from 'react-beautiful-dnd';
import { replaceCards } from '@/utils/comps/project';
import { useTypedDispatch } from '@hooks/useStore';
import { changeProject } from '@store/features/projects/projectsSlice';
import './Board.scss';

interface BoardProps {
  project: Project;
}

const Board: React.FC<BoardProps> = ({ project }) => {
  const dispatch = useTypedDispatch();
  const width = 100 / project.tasks.length + '%';

  useEffect(() => {
    scrollToStart();
  }, []);

  const onDragEnd = ({ source, destination }: DropResult) => {
    if (destination) {
      console.log('dragend')
      dispatch(changeProject(replaceCards(project, source, destination)));
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="project-board">
        <div className="project-board__container">
          {project.tasks.map((col) => {
            return (
              <Droppable droppableId={col.status} key={col.status}>
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="project-board__col"
                    style={{ width }}
                  >
                    <header className="project-board__header">
                      <h4 className="project-board__header-title">{col.status}</h4>
                      <button className="project-board__header-btn">
                        <PlusIcon />
                      </button>
                    </header>
                    <div className="project-board__cards">
                      {col.items.map((item, idx) => (
                        <BoardCard
                          className="project-board__cards-item"
                          item={item}
                          index={idx}
                          key={item.id}
                        />
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </div>
    </DragDropContext>
  );
};

export default Board;
