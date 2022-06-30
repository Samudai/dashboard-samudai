import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTokensState } from '@/store/widgetFeatures/selectors';
import { fetchTokens } from '@/store/widgetFeatures/tokens/tokensAsync';
import { clearTokensData } from '@/store/widgetFeatures/tokens/tokensSlice';
import Block from '@components/Block/Block';
import TokensItem from './TokensItem';
import './Tokens.scss';

const Tokens = (props = {}) => {
  const { data } = useSelector(getTokensState);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTokens());
    return () => dispatch(clearTokensData());
  }, []);

  return (
    <Block {...props} className="tokens">
      <Block.Header>
        <Block.Title>Tokens</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="tokens__list">
        <TokensItem total="Total" amount="Amount" price="Price" className="tokens-item_title" idx="title" />
        {data.map(TokensItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Tokens;
