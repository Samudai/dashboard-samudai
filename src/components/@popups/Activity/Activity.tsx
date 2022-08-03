import Popup from '../Popup/Popup';
import PopupBox from '../Popup/PopupBox';
import CreateTask from './components/createtask/CreateTask';
import ProjectStatus from './components/projectStatus/ProjectStatus';
import Request from './components/request/Request';
import TaskStatus from './components/taskStatus/TaskStatus';
import ActivityNotification from './elements/ActivityNotification';
import { selectPopups, toggleActivity } from 'store/features/popup/popupSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import CloseButton from 'ui/CloseButton/CloseButton';
import './Activity.scss';

const Activity: React.FC = (props) => {
  const { activity } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleActivity(false));
  };

  return (
    <PopupBox
      active={activity}
      className="activity-popup"
      popupClassName="activity-popup__popup"
    >
      <Popup className="activity-popup__wrapper" onClose={onClose}>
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
            <h3 className="activity-popup__title activity-popup__title_period">
              This week
            </h3>
            <ActivityNotification>
              <ProjectStatus />
            </ActivityNotification>
            <ActivityNotification>
              <TaskStatus />
            </ActivityNotification>
          </div>
        </div>
      </Popup>
    </PopupBox>
  );
};

export default Activity;
