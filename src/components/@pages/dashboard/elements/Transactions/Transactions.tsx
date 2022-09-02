import { useEffect, useState } from 'react';
import TransactionsSkeleton from './TransactionsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import TransactionsItem from './TransactionsItem';
import '../../styles/Transactions.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Transactions: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async () => {
    const { data } = await axios.get('/mockup/transactions.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="transactions">
      <Block.Header className="transactions__header">
        <Block.Title>Recent Transactions</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="transactions__list"
          component="ul"
          loading={loading}
          skeleton={<TransactionsSkeleton />}
        >
          {data.map(TransactionsItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Transactions;
