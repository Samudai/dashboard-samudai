import { DragDropContext, DropResult, Droppable } from 'react-beautiful-dnd';
import { IProject } from 'root/@types/Project';
import { updateItem } from 'store/features/projects/slice';
import { useTypedDispatch } from 'hooks/useStore';
import BoardCard from 'components/Board/elements/BoardCard';
import PlusIcon from 'ui/SVG/PlusIcon';
import { KanbanHelper } from 'utils/helpers/KanbanHelper';
import styles from './styles/Board.module.scss';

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
      <div className={styles.root}>
        <div className={styles.container}>
          <div className={styles.workspace}>
            {list.map((col) => (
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
  );
};

export default Board;
