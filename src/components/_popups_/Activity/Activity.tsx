import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import { selectPopups, toggleActivity } from '@store/features/popup/popupSlice';
import CloseButton from '@ui/CloseButton/CloseButton';
import Popup from '../Popup/Popup';
import ActivityNotification from './elements/ActivityNotification';
import Request from './components/request/Request';
import CreateTask from './components/createtask/CreateTask';
import ProjectStatus from './components/projectStatus/ProjectStatus';
import TaskStatus from './components/taskStatus/TaskStatus';
import './Activity.scss';

const Activity: React.FC = (props) => {
  const { activity } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleActivity(false));
  };

  return (
    <Popup
      active={activity}
      className="activity-popup"
      scrollableClass="activity-popup__scrollable"
    >
      <div className="activity-popup__wrapper">
        <CloseButton className="activity-popup__close" onClick={onClose} />
        <h3 className="activity-popup__title">Latest Activity</h3>
        <div className="activity-popup__body">
          <div className="activity-popup__period">
            <ActivityNotification filled>
              <Request />
            </ActivityNotification>
            <ActivityNotification filled>
              <CreateTask />
            </ActivityNotification>
          </div>
          <div className="activity-popup__period">
            <h3 className="activity-popup__title activity-popup__title_period">This week</h3>
            <ActivityNotification>
              <ProjectStatus />
            </ActivityNotification>
            <ActivityNotification >
              <TaskStatus />
            </ActivityNotification>
          </div>
        </div>
      </div>
    </Popup>
  );
};

export default Activity;
