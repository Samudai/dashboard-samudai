import { useEffect } from 'react';
import TotalBalanceSkeleton from './partials/TotalBalanceSkeleton';
import { selectUserData } from 'store/features/user/slice';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import './TotalBalance.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const TotalBalance: React.FC = (props = {}) => {
  const user = useTypedSelector(selectUserData);
  const [fetchData, loading] = useRequest(async function () {});

  const convertToUSD = (value: number) => {
    if (isNaN(value)) return 0;
    return value * 19330.2;
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="total-balance__content"
          loading={loading}
          skeleton={<TotalBalanceSkeleton />}
        >
          <div className="total-balance__sum">
            <h2 className="total-balance__sum-token">
              {user && user.balance.btc.toFixed(8)}
            </h2>
            <h3 className="total-balance__sum-dollar">
              ${user && convertToUSD(user.balance.btc).toFixed(2)}
            </h3>
          </div>
          <div className="total-balance__token">BTC</div>
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default TotalBalance;
