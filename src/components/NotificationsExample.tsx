import React from 'react';
import { getRandomInt } from 'root/mockup/utils';
import { notificationPush } from 'store/features/notifications/slice';
import { PushNoticationType } from 'store/features/notifications/state';
import { useTypedDispatch } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';

interface NotificationsExampleProps {}

const NotificationsExample: React.FC<NotificationsExampleProps> = () => {
  const dispatch = useTypedDispatch();

  const handleAlert = (type: PushNoticationType['type']) => {
    return () => {
      const data: PushNoticationType = {
        type,
        timeout: getRandomInt(4000, 10000),
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        title: "Your complaint can't be recived",
      };

      dispatch(notificationPush(data));
    };
  };

  return (
    <React.Fragment>
      <NotificationsExampleStyles />
      <div className="container">
        <div className="tstnft">
          <Button className="tstnft-btn tstnft-red" onClick={handleAlert('Failure')}>
            <span>Failure</span>
          </Button>
          <Button
            color="orange"
            className="tstnft-btn"
            onClick={handleAlert('Attention')}
          >
            <span>Attention</span>
          </Button>
          <Button color="green" className="tstnft-btn" onClick={handleAlert('Success')}>
            <span>Success</span>
          </Button>
        </div>
      </div>
    </React.Fragment>
  );
};

function NotificationsExampleStyles() {
  return (
    <style jsx>{`
      .tstnft {
        width: 100%;
        height: 100px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 20px;
      }

      .tstnft-btn {
        min-width: 129px;
        padding: 12px;
      }
      .tstnft-red {
        color: #fff;
        background: rgba(205, 0, 0, 1) !important;
      }
    `}</style>
  );
}

export default NotificationsExample;
