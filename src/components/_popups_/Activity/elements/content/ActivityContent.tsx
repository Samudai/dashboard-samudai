import { Moment } from 'moment';
import './ActivityContent.scss';

interface ActivityContentProps {
  user: {
    img: string;
    name: string
  }
  time: Moment;
  header: JSX.Element;
  children?: React.ReactNode;
}

const ActivityContent: React.FC<ActivityContentProps> = ({
  user, 
  time,
  header,
  children
}) => {
  return (
    <div className="activity-header">
      <div className="activity-header__img">
        <img src={user.img} alt="img" />
      </div>
      <div className="activity-header__content">
        <p className="activity-header__action">
          <strong className='name'>{user.name}</strong>{" "}
          {header}
        </p>
        <p className="activity-header__time">{time.fromNow()}</p>
        {children}
      </div>
    </div>
  );
}

export default ActivityContent;