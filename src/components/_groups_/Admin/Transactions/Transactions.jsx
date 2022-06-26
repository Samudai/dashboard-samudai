import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import transactionsData from '@/mockup/transactions.json';
import TransactionsItem from './TransactionsItem';
import './Transactions.scss';

const Transactions = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("transactions", className)}>
      <Block.Header className="transactions__header">
        <Block.Title>Recent Transactions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="transactions__list">
        {transactionsData.map(TransactionsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Transactions;
