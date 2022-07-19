import moment from 'moment';
import ActivityContent from '../../elements/content/ActivityContent';
import AcitivityTask from '../../elements/task/AcitivityTask';
import './CreateTask.scss';

const CreateTask: React.FC = (props) => {
  return (
    <div className="activity-create-task">
      <ActivityContent
        user={{
          img: '/mockup/img/user-2.png',
          name: 'Alena Williams',
        }}
        time={moment().subtract(2, 'hour')}
        header={
          <>
            <strong className="action"> is creating new task in Smart watch project</strong>
          </>
        }
      >
        <AcitivityTask 
          className="activity-create-task__task"
          attachments={1}
          comments={0}
          icon="/mockup/img/tasks/clock.png"
          name='Smart watch screen design'
        />
      </ActivityContent>
    </div>
  );
};

export default CreateTask;
