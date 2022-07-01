import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import Block from '@components/Block/Block';
import './TotalBalance.scss';

const TotalBalance = (props = {}) => {
  const { data } = useSelector(getUserState);

  const convertToUSD = (value) => {
    if (isNaN(value)) return 0;
    return value * 19330.2;
  };

  return (
    <Block {...props} className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable className="total-balance__content">
        <div className="total-balance__sum">
          <h2 className="total-balance__sum-token">{data && data.balance.btc.toFixed(8)}</h2>
          <h3 className="total-balance__sum-dollar">
            ${data && convertToUSD(data.balance.btc).toFixed(2)}
          </h3>
        </div>
        <div className="total-balance__token">BTC</div>
      </Block.Scrollable>
    </Block>
  );
};

export default TotalBalance;
