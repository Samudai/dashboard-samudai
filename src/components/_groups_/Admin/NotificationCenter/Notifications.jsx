import React from 'react';
import cn from 'classnames';
import requestsData from '@/mockup/requests';
import transactionData from '@/mockup/transactions.json';
import Block from '@components/Block/Block';
import NotificationsRequest from './notificationsRequest';
import NotificationsTransaction from './NotificationsTransaction';
import './Notifications.scss';

const Notifications = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("notifications", className)}>
      <Block.Header>
        <Block.Title>Notification Center</Block.Title>
      </Block.Header>
      <Block.Scrollable className="notifications__content">
        <div className="notifications__col notifications__col_requests">
          <h3 className="notifications__title">Incoming requests</h3>
          <ul className="notifications__list">
            {requestsData.map(NotificationsRequest)}
          </ul>
        </div>
        <div className="notifications__col notifications__col_payments">
          <h3 className="notifications__title">Payments pending receipt</h3>
          <ul className="notifications__list">
            {transactionData.map(NotificationsTransaction)}
          </ul>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default Notifications;
