import RoundBorder from '@ui/RoundBorder/RoundBorder';
import AttachmentIcon from '@ui/SVG/AttachmentIcon';
import CommentsIcon from '@ui/SVG/CommentsIcon';
import clsx from 'clsx';
import './AcitivityTask.scss';

interface AcitivityTaskProps {
  className?: string;
  icon: string;
  name: string;
  attachments: number;
  comments: number;
}

const AcitivityTask: React.FC<AcitivityTaskProps> = ({
  icon, name, attachments, comments, className
}) => {
  return (
    <div className={clsx("activity-task", className)}>
      <div className="activity-task__icon">
        <RoundBorder />
        <img src={icon} alt="icon" />
      </div>
      <div className="activity-task__content">
        <h4 className="activity-task__name">{name}</h4>
        <ul className="activity-task__list">
          <li className="activity-task__item activity-task__item_attachments">
            <AttachmentIcon />
            <p><strong>{attachments}</strong> fig</p>
          </li>
          <li className="activity-task__item activity-task__item_comments">
            <CommentsIcon />
            <p><strong>{comments}</strong></p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AcitivityTask;