import dayjs from 'dayjs';
import RoundBorder from 'ui/RoundBorder/RoundBorder';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import CommentsIcon from 'ui/SVG/CommentsIcon';

const TasksItem: React.FC<any> = ({
  title,
  files,
  comments,
  icon,
  createdAt,
}) => {
  return (
    <li className="tasks__item tasks-item">
      <div className="tasks-item__icon">
        <RoundBorder className="tasks-item__icon-border" />
        <img src={icon} alt="icon" />
      </div>
      <div className="tasks-item__content">
        <h3 className="tasks-item__title">{title}</h3>
        <div className="tasks-item__info">
          <button className="tasks-item__info-item">
            <AttachmentIcon className="tasks-item__info-icon" />
            <span className="tasks-item__info-name">{files.length}</span>
            <span className="tasks-item__info-ext">fig</span>
          </button>
          <button className="tasks-item__info-item">
            <CommentsIcon className="tasks-item__info-icon" />
            <span className="tasks-item__info-name">
              {comments.length} comments
            </span>
          </button>
        </div>
      </div>
      <div className="tasks-item__time">
        <span className="tasks-item__info-fromnow">
          {dayjs(createdAt).fromNow()}
        </span>
      </div>
    </li>
  );
};

export default TasksItem;
