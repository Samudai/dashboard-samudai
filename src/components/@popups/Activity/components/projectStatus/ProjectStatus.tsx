import moment from 'moment';
import ActivityContent from '../../elements/content/ActivityContent';
import './ProjectStatus.scss';

const ProjectStatus: React.FC = (props) => {
  return (
    <div className="activity-project-status">
      <ActivityContent
        user={{
          img: '/mockup/img/user-3.png',
          name: 'Phyllis Hall',
        }}
        time={moment().subtract(3, 'day').subtract(3, 'hour')}
        header={
          <>
            set the status of <strong className="action">Sleep app project</strong> to{' '}
            <strong className="status">In work</strong>
          </>
        }
      />
    </div>
  );
};

export default ProjectStatus;
