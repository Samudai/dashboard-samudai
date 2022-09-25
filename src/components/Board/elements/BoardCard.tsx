import React from 'react';
import { Draggable, DraggableProvidedDraggableProps } from 'react-beautiful-dnd';
import clsx from 'clsx';
import { ITask } from 'utils/types/Project';
import Members from 'ui/Members/Members';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import PenIcon from 'ui/SVG/PenIcon';
import { FileHelper } from 'utils/helpers/FileHelper';
import styles from '../styles/BoardCard.module.scss';

interface BoardCardProps {
  item: ITask;
  index: number;
  className?: string;
  onClick: (id: string) => void;
}

const BoardCard: React.FC<BoardCardProps> = ({ item, index, className, onClick }) => {
  const { title, contributors, attachments, comments } = item;

  const getDraggableStyle = (
    isDragging: boolean,
    styles: DraggableProvidedDraggableProps['style']
  ) => ({
    ...styles,
    cursor: isDragging ? 'grab' : 'pointer'
  });

  return (
    <Draggable draggableId={item.id.toString()} index={index} key={item.id}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={getDraggableStyle(snapshot.isDragging, provided.draggableProps.style)}
          className={clsx(styles.root, className)}
          onClick={() => onClick(item.id)}
        >
          <div className={styles.head}>
            <h5 className={styles.headName}>{title}</h5>
            <button className={styles.headSettings}>
              <PenIcon />
            </button>
          </div>
          <div className={styles.members}>
            <Members users={contributors.map((c) => c.avatar)} />
          </div>
          <div className={styles.info}>
            <button className={clsx(styles.infoItem, styles.infoItemFiles)}>
              <AttachmentIcon className={styles.infoIcon} />
              <p className={styles.infoValue}>
                {attachments.length > 1 && attachments.length}
                {attachments.length === 1 && (
                  <>
                    1 files.<span>{FileHelper.getFileExt(attachments[0])}</span>
                  </>
                )}
                {attachments.length === 0 && <span>0</span>}
              </p>
            </button>
            <button className={clsx(styles.infoItem, styles.infoItemComments)}>
              <CommentsIcon className={styles.infoIcon} />
              <p className={styles.infoValue}>{comments.length} comments</p>
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default BoardCard;
