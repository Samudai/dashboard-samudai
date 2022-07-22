import { useEffect } from 'react';
import TransactionsSkeleton from './elements/TransactionsSkeleton';
import { selectNotificationTransaction } from 'store/notifications/transactions/transactionsSlice';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import { Block, Skeleton } from 'components';
import TransactionsItem from './TransactionsItem';
import './Transactions.scss';

const Transactions: React.FC = () => {
  const { data } = useTypedSelector(selectNotificationTransaction);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
