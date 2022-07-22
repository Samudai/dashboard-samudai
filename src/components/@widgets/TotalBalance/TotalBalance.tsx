import TotalBalanceSkeleton from './elements/TotalBalanceSkeleton';
import { selectUserData } from 'store/features/user/userSlice';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import { Block, SkeletonContainer } from 'components';
import './TotalBalance.scss';
import { useEffect } from 'react';

const TotalBalance: React.FC = (props = {}) => {
  const user = useTypedSelector(selectUserData);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise(res => {});
  });

  const convertToUSD = (value: number) => {
    if (isNaN(value)) return 0;
    return value * 19330.2;
  };

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <Block className="total-balance">
      <Block.Header>
        <Block.Title type="h4">Total Balance</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <SkeletonContainer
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
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default TotalBalance;
