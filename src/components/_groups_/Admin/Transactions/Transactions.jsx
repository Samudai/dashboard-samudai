import React from 'react';
import { useSelector } from 'react-redux';
import { getTransactionsState } from '@/store/selectors';
import Block from '@components/Block/Block';
import TransactionsItem from './TransactionsItem';
import './Transactions.scss';

const Transactions = (props = {}) => {
  const { data } = useSelector(getTransactionsState);

  return (
    <Block {...props} className="transactions">
      <Block.Header className="transactions__header">
        <Block.Title>Recent Transactions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="transactions__list">
        {data.map(TransactionsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Transactions;
