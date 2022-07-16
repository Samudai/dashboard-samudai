import clsx from 'clsx';
import './ActivityNotification.scss';

interface ActivityNotificationProps {
  filled?: boolean;
  children?: React.ReactNode;
}

const ActivityNotification: React.FC<ActivityNotificationProps> = ({ filled, children }) => {
  return (
    <div className={clsx('activity-notification', { filled })}>
      <div className="activity-notification__content">{children}</div>
    </div>
  );
};

export default ActivityNotification;
