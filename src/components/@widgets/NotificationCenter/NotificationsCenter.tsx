import RequestsSkeleton from './elements/RequestsSkeleton';
import TransactionsSkeleton from './elements/TransactionsSkeleton';
import { selectNotificationRequest } from 'store/notifications/requests/requestsSlice';
import { selectNotificationTransaction } from 'store/notifications/transactions/transactionsSlice';
import { useTypedSelector } from 'hooks/useStore';
import { Block, Skeleton } from 'components';
import NotificationsRequest from './NotificationsRequest';
import NotificationsTransaction from './NotificationsTransaction';
import styles from './elements/RequestsSkeleton.module.scss';
import './Notifications.scss';

const NotificationsCenter: React.FC = (props = {}) => {
  let { data: requests, loading: requestLoading } = useTypedSelector(
    selectNotificationRequest
  );
  let { data: transactions, loading: transactionsLoading } = useTypedSelector(
    selectNotificationTransaction
  );

  requestLoading = transactionsLoading = true;

  return (
    <Block {...props} className="notifications">
      <Block.Header>
        <Block.Title>Notification Center</Block.Title>
      </Block.Header>
      <Block.Scrollable className="notifications__content">
        <div className="notifications__col notifications__col_requests">
          <h3 className="notifications__title">
            {requestLoading ? (
              <Skeleton.Title className={styles.title} />
            ) : (
              'Incoming requests'
            )}
          </h3>
          <Skeleton
            className="notifications__list"
            component="ul"
            loading={requestLoading}
            skeleton={<RequestsSkeleton />}
          >
            {requests.map(NotificationsRequest)}
          </Skeleton>
        </div>
        <div className="notifications__col notifications__col_payments">
          <h3 className="notifications__title">
            {transactionsLoading ? (
              <Skeleton.Title className={styles.title} />
            ) : (
              'Payments pending receipt'
            )}
          </h3>
          <Skeleton
            className="notifications__list"
            component="ul"
            loading={transactionsLoading}
            skeleton={<TransactionsSkeleton />}
          >
            {transactions.map(NotificationsTransaction)}
          </Skeleton>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default NotificationsCenter;
