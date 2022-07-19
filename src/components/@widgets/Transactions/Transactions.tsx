import { selectNotificationTransaction } from 'store/notifications/transactions/transactionsSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import TransactionsItem from './TransactionsItem';
import './Transactions.scss';

const Transactions: React.FC = () => {
  const { data } = useTypedSelector(selectNotificationTransaction);

  return (
    <Block className="transactions">
      <Block.Header className="transactions__header">
        <Block.Title>Recent Transactions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="transactions__list">
        {data.map(TransactionsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Transactions;
