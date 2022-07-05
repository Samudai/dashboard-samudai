import React from 'react';
import cn from 'classnames';
import DotsIcon from '@ui/SVG/DotsIcon';
import AttachmentIcon from '@ui/SVG/AttachmentIcon';
import CommentsIcon from '@ui/SVG/CommentsIcon';
import Members from '@ui/Members/Members';
import './BoardCard.scss';

const BoardCard = ({ item, className }) => {
  const { name, members, files, comments } = item;
  return (
    <div className={cn("board-card", className)}>
      <div className="board-card__header">
        <h5 className="board-card__name">{name}</h5>
        <button className="board-card__settings">
          <DotsIcon />
        </button>
      </div>
      <div className="board-card__members">
        <Members users={members} />
      </div>
      <div className="board-card__info">
        <button className="board-card__info-item board-card__info-item_files">
          <AttachmentIcon className="board-card__info-icon" />
          <p className="board-card__info-value">{files.length} <span>fig</span></p>
        </button>
        <button className="board-card__info-item board-card__info-item_comments">
          <CommentsIcon className="board-card__info-icon" />
          <p className="board-card__info-value">{comments}</p>
        </button>
      </div>
    </div>
  );
};

export default BoardCard;
