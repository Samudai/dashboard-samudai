import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getRequestsState, getTransactionsState } from '@/store/widgetFeatures/selectors';
import { fetchRequests } from '@/store/widgetFeatures/requests/requestsAsync';
import { fetchTransactions } from '@/store/widgetFeatures/transactions/transactionsAsync';
import { clearRequestsData } from '@/store/widgetFeatures/requests/requestsSlice';
import { clearTransactionsData } from '@/store/widgetFeatures/transactions/transactionsSlice';
import Block from '@components/Block/Block';
import NotificationsRequest from './NotificationsRequest';
import NotificationsTransaction from './NotificationsTransaction';
import './Notifications.scss';

const Notifications = (props = {}) => {
  const { transactions, requests } = useSelector(state => ({
    transactions: getTransactionsState(state),
    requests: getRequestsState(state)
  }));
  const dispatch = useDispatch();

  useEffect(() => {
    let hasTransactions = true;
    let hasRequests = true;

    if(!transactions.data.length) {
      dispatch(fetchTransactions());
    }
    if(!requests.data.length) {
      dispatch(fetchRequests());
    }

    return () => {
      if(!hasTransactions) {
        dispatch(clearTransactionsData());
      }
      if(!hasRequests) {
        dispatch(clearRequestsData());
      }
    }
  }, []);

  return (
    <Block {...props} className="notifications">
      <Block.Header>
        <Block.Title>Notification Center</Block.Title>
      </Block.Header>
      <Block.Scrollable className="notifications__content">
        <div className="notifications__col notifications__col_requests">
          <h3 className="notifications__title">Incoming requests</h3>
          <ul className="notifications__list">{requests.data.map(NotificationsRequest)}</ul>
        </div>
        <div className="notifications__col notifications__col_payments">
          <h3 className="notifications__title">Payments pending receipt</h3>
          <ul className="notifications__list">
            {transactions.data.map(NotificationsTransaction)}
          </ul>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default Notifications;
