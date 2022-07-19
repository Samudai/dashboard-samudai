import moment from 'moment';
import ActivityContent from '../../elements/content/ActivityContent';
import AcitivityTask from '../../elements/task/AcitivityTask';
import './TaskStatus.scss';

const TaskStatus: React.FC = (props) => {
  return (
    <div className="activity-task-status">
      <ActivityContent
        user={{
          img: '/mockup/img/user-4.png',
          name: 'Alena Williams',
        }}
        time={moment().subtract(4, 'day').subtract(10, 'hour')}
        header={
          <>
            set the status <strong className="action">of task</strong>
            <strong className="status">Review</strong>
          </>
        }
      >
        <AcitivityTask 
          className='activity-task-status__task'
          attachments={1}
          comments={1}
          icon="/mockup/img/tasks/laptop.png"
          name='Night mode for sleep app'
        />
      </ActivityContent>
    </div>
  );
};

export default TaskStatus;
