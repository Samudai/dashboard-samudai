import { selectNotificationRequest } from 'store/notifications/requests/requestsSlice';
import { selectNotificationTransaction } from 'store/notifications/transactions/transactionsSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import NotificationsRequest from './NotificationsRequest';
import NotificationsTransaction from './NotificationsTransaction';
import './Notifications.scss';

const NotificationsCenter: React.FC = (props = {}) => {
  const { data: requests } = useTypedSelector(selectNotificationRequest);
  const { data: transactions } = useTypedSelector(
    selectNotificationTransaction
  );

  return (
    <Block {...props} className="notifications">
      <Block.Header>
        <Block.Title>Notification Center</Block.Title>
      </Block.Header>
      <Block.Scrollable className="notifications__content">
        <div className="notifications__col notifications__col_requests">
          <h3 className="notifications__title">Incoming requests</h3>
          <ul className="notifications__list">
            {requests.map(NotificationsRequest)}
          </ul>
        </div>
        <div className="notifications__col notifications__col_payments">
          <h3 className="notifications__title">Payments pending receipt</h3>
          <ul className="notifications__list">
            {transactions.map(NotificationsTransaction)}
          </ul>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default NotificationsCenter;
