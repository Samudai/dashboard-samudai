import PlusIcon from '@ui/SVG/PlusIcon';
import BoardCard from '@components/BoardCard/BoardCard';
import { Project } from '@store/features/projects/projectsTypes';
import './Board.scss';

interface BoardProps {
  data: Project
}

const Board: React.FC<BoardProps> = ({ data }) => {
  const width = 100 / data.tasks.length + '%';

  return (
    <div className="project-board">
      <div className="project-board__container">
        {data.tasks.map((col) => {
          return (
            <div className="project-board__col" style={{ width }} key={col.status}>
              <header className="project-board__header">
                <h4 className="project-board__header-title">{col.status}</h4>
                <button className="project-board__header-btn">
                  <PlusIcon />
                </button>
              </header>
              <div className="project-board__cards">
                {col.items.map((item) => (
                  <BoardCard className="project-board__cards-item" item={item} key={item.id} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Board;
