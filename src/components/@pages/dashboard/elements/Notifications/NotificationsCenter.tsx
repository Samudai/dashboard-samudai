import { useEffect, useState } from 'react';
import RequestsSkeleton from './skeleton/RequestsSkeleton';
import TransactionsSkeleton from './skeleton/TransactionsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import NotificationsRequest from './NotificationsRequest';
import NotificationsTransaction from './NotificationsTransaction';
import styles from './styles/RequestsSkeleton.module.scss';
import './styles/Notifications.scss';

const NotificationsCenter: React.FC = (props = {}) => {
  const [requests, setRequests] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  const [fetchRequests, loadingRequests] = useRequest(async () => {
    const { data } = await axios.get('/mockup/requests.json');
    setRequests(data);
  });
  const [fetchTransactions, loadingTransactions] = useRequest(async () => {
    const { data } = await axios.get('/mockup/transactions.json');
    setTransactions(data);
  });

  useEffect(() => {
    fetchTransactions();
    fetchRequests();
  }, []);

  return (
    <Block {...props} className="notifications">
      <Block.Header>
        <Block.Title>Notification Center</Block.Title>
      </Block.Header>
      <Block.Scrollable className="notifications__content">
        <div className="notifications__col notifications__col_requests">
          <h3 className="notifications__title">
            {loadingRequests ? (
              <Skeleton.Title className={styles.title} />
            ) : (
              'Incoming requests'
            )}
          </h3>
          <Skeleton
            className="notifications__list"
            component="ul"
            loading={loadingRequests}
            skeleton={<RequestsSkeleton />}
          >
            {/* {requests.map(NotificationsRequest)} */}
          </Skeleton>
        </div>
        <div className="notifications__col notifications__col_payments">
          <h3 className="notifications__title">
            {loadingTransactions ? (
              <Skeleton.Title className={styles.title} />
            ) : (
              'Payments pending receipt'
            )}
          </h3>
          <Skeleton
            className="notifications__list"
            component="ul"
            loading={loadingTransactions}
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
