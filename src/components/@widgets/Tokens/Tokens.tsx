import { useEffect, useState } from 'react';
import TokensSkeleton from './elements/TokensSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, Skeleton } from 'components';
import TokensItem from './TokensItem';
import './Tokens.scss';

const Tokens: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async () => {
    await new Promise((res) => {});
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
