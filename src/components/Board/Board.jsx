import React from 'react';
import PlusIcon from '@ui/SVG/PlusIcon';
import BoardCard from '@components/BoardCard/BoardCard';
import './Board.scss';

const Board = ({ data, onClick }) => {
  const width = 100 / data.length + '%';
  return (
    <div className="project-board">
      <div className="project-board__container">
        {data.map((col) => {
          return (
            <div className="project-board__col" style={{ width }} key={col.title}>
              <header className="project-board__header">
                <h4 className="project-board__header-title">{col.title}</h4>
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
