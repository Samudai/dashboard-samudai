import React from 'react';
import clsx from 'clsx';
import DotsIcon from 'ui/SVG/DotsIcon';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import Members from 'ui/Members/Members';
import './BoardCard.scss';
import { Draggable } from 'react-beautiful-dnd';
import { ITask } from 'types/Project';

interface BoardCardProps {
  item: ITask;
  index: number;
  className?: string;
}

const BoardCard: React.FC<BoardCardProps> = ({ item, index, className }) => {
  const { title, contributors, attachments, comments } = item;
  return (
    <Draggable draggableId={item.id.toString()} index={index} key={item.id}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={clsx('board-card', className)}
        >
          <div className="board-card__header">
            <h5 className="board-card__name">{title}</h5>
            <button className="board-card__settings">
              <DotsIcon />
            </button>
          </div>
          <div className="board-card__members">
            <Members users={contributors.map(c => c.avatar)} />
          </div>
          <div className="board-card__info">
            <button className="board-card__info-item board-card__info-item_files">
              <AttachmentIcon className="board-card__info-icon" />
              <p className="board-card__info-value">
                {attachments.length} <span>fig</span>
              </p>
            </button>
            <button className="board-card__info-item board-card__info-item_comments">
              <CommentsIcon className="board-card__info-icon" />
              <p className="board-card__info-value">{comments}</p>
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default BoardCard;
