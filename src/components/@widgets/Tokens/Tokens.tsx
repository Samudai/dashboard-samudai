import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import TokensItem from './TokensItem';
import './Tokens.scss';

const Tokens: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const fetchTokens = async () => {
    const { data } = await axios.get<any[]>('/mockup/tokens.json');
    setData(data);
  };

  useEffect(() => {
    fetchTokens();
  }, []);

  return (
    <Block className="tokens">
      <Block.Header>
        <Block.Title>Tokens</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="tokens__list">
        <TokensItem
          total="Total"
          amount="Amount"
          price="Price"
          className="tokens-item_title"
          idx="title"
        />
        {data.map(TokensItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Tokens;
