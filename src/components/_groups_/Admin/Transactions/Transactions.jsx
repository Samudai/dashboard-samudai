import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTransactionsState } from '@/store/widgetFeatures/selectors';
import { fetchTransactions } from '@/store/widgetFeatures/transactions/transactionsAsync';
import { clearTransactionsData } from '@/store/widgetFeatures/transactions/transactionsSlice';
import Block from '@components/Block/Block';
import TransactionsItem from './TransactionsItem';
import './Transactions.scss';

const Transactions = (props = {}) => {
  const { data } = useSelector(getTransactionsState);
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchTransactions());
    return () => dispatch(clearTransactionsData());
  }, []);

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
