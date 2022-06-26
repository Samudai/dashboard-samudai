import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import tokensData from '@/mockup/tokens.json';
import TokensItem from './TokensItem';
import './Tokens.scss';

const Tokens = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("tokens", className)}>
      <Block.Header>
        <Block.Title>Tokens</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="tokens__list">
        <TokensItem total="Total" amount="Amount" price="Price" className="tokens-item_title" idx="title" />
        {tokensData.map(TokensItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Tokens;
