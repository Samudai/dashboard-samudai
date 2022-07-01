import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import TokensItem from './TokensItem';
import { $get } from '@/http/$axios';
import './Tokens.scss';

const Tokens = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchTokens = async () => {
    const { data } = await $get('./mockup/tokens.json');
    setData(data);
  };

  useEffect(() => {
    fetchTokens();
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
