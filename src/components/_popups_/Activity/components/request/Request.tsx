import moment from 'moment';
import ActivityContent from '../../elements/content/ActivityContent';
import './Request.scss';

const Request: React.FC = () => {
  return (
    <div className="activity-request">
      <ActivityContent
        user={{
          img: '/mockup/img/user-1.png',
          name: 'Phyllis Hall',
        }}
        time={moment().subtract(1, 'hour')}
        header={
          <>
            sent you a <strong className="action">connection request</strong>
          </>
        }
      >
        <div className="activity-request__buttons">
          <button className="activity-request__btn activity-request__btn_cancel">
            Cancel
          </button>
          <button className="activity-request__btn activity-request__btn_confirm">
            Confirm
          </button>
        </div>
      </ActivityContent>
    </div>
  );
};

export default Request;
