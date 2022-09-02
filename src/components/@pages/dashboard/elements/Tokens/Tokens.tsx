import { useEffect, useState } from 'react';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TokensItem from './TokensItem';
import TokensSkeleton from './TokensSkeleton';
import '../../styles/Tokens.scss';

const Tokens: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async () => {
    const { data } = await axios.get<any[]>('/mockup/tokens.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="tokens">
      <Block.Header>
        <Block.Title>Tokens</Block.Title>
      </Block.Header>
      <Block.Scrollable className="tokens__content">
        <Skeleton
          className="tokens__list"
          component="ul"
          loading={loading}
          skeleton={<TokensSkeleton />}
          afterStart={
            <TokensItem
              total="Total"
              amount="Amount"
              price="Price"
              className="tokens-item_title"
              idx="title"
            />
          }
        >
          {data.map(TokensItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Tokens;
