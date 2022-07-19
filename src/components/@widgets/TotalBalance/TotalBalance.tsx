import { selectUserData } from 'store/features/user/userSlice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import './TotalBalance.scss';

const TotalBalance: React.FC = (props = {}) => {
  const user = useTypedSelector(selectUserData);

  const convertToUSD = (value: number) => {
    if (isNaN(value)) return 0;
    return value * 19330.2;
  };

  return (
    <Block className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable className="total-balance__content">
        <div className="total-balance__sum">
          <h2 className="total-balance__sum-token">
            {user && user.balance.btc.toFixed(8)}
          </h2>
          <h3 className="total-balance__sum-dollar">
            ${user && convertToUSD(user.balance.btc).toFixed(2)}
          </h3>
        </div>
        <div className="total-balance__token">BTC</div>
      </Block.Scrollable>
    </Block>
  );
};

export default TotalBalance;
