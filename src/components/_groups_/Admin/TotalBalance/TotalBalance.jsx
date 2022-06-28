import React from 'react';
import Block from '@components/Block/Block';
import './TotalBalance.scss';

const TotalBalance = (props = {}) => {
  return (
    <Block {...props} className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable className="total-balance__content">
        <div className="total-balance__sum">
          <h2 className="total-balance__sum-token">{(0.5896645219248219).toFixed(8)}</h2>
          <h3 className="total-balance__sum-dollar">$50,000.56</h3>
        </div>
        <div className="total-balance__token">BTC</div>
      </Block.Scrollable>
    </Block>
  );
}

export default TotalBalance;