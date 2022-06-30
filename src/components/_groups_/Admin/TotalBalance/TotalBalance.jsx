import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getBalanceState } from '@/store/widgetFeatures/selectors';
import { clearBalanceData } from '@/store/widgetFeatures/balance/balanceSlice';
import { fetchBalance } from '@/store/widgetFeatures/balance/balanceAsync';
import Block from '@components/Block/Block';
import './TotalBalance.scss';

const TotalBalance = (props = {}) => {
  const { data } = useSelector(getBalanceState);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchBalance());
    return () => dispatch(clearBalanceData());
  }, []);

  return (
    <Block {...props} className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable className="total-balance__content">
        <div className="total-balance__sum">
          <h2 className="total-balance__sum-token">{data && (data.amount).toFixed(8)}</h2>
          <h3 className="total-balance__sum-dollar">${data && data.dollar}</h3>
        </div>
        <div className="total-balance__token">BTC</div>
      </Block.Scrollable>
    </Block>
  );
}

export default TotalBalance;