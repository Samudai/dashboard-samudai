import { DragDropContext, DropResult, Droppable } from 'react-beautiful-dnd';
import { IProject } from 'root/@types/Project';
import { KanbanHelper } from 'utils/helpers/KanbanHelper';
import { updateItem } from 'store/features/projects/slice';
import { useTypedDispatch } from 'hooks/useStore';
import BoardCard from 'components/BoardCard/BoardCard';
import PlusIcon from 'ui/SVG/PlusIcon';
import './Board.scss';

interface BoardProps {
  project: IProject;
}

const Board: React.FC<BoardProps> = ({ project }) => {
  const dispatch = useTypedDispatch();
  const list = KanbanHelper.getListItems(project.tasks);

  const onDragEnd = (dropResult: DropResult) => {
    const newItem = KanbanHelper.insertItem(list, dropResult);
    if (newItem) {
      dispatch(
        updateItem({
          project_id: project.id,
          task: newItem,
        })
      );
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="project-board">
        <div className="project-board__container">
          {list.map((col) => (
            <Droppable droppableId={col.name} key={col.name}>
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="project-board__col"
                >
                  <header className="project-board__header">
                    <h4 className="project-board__header-title">{col.name}</h4>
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
          ))}
        </div>
      </div>
    </DragDropContext>
  );
};

export default Board;
