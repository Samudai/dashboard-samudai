import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { GnosisFetch } from '@samudai_xyz/web3-sdk';
import {
  selectAccess,
  selectAccessList,
  selectActiveDao,
  selectProvider,
  selectTokenCurrency,
} from 'store/features/common/slice';
import { useLazyGetDefaultProviderQuery } from 'store/services/Dashboard/dashboard';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TransactionsItem from './TransactionsItem';
import TransactionsSkeleton from './TransactionsSkeleton';
import '../../styles/Transactions.scss';

const Transactions: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [chainId, setChainId] = useState<number>(0);
  // const [fetchData, loading] = useRequest(async () => {
  //   const { data } = await axios.get('/mockup/transactions.json');
  //   setData(data);
  // });
  const [loading, setLoading] = useState<boolean>(false);
  const providerEth = useTypedSelector(selectProvider);
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [defaultProvider] = useLazyGetDefaultProviderQuery();
  const navigate = useNavigate();
  const access =
    useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
  // const token = useTypedSelector(selectTokenCurrency);
  // const [val, setVal] = useState<string>('');

  // setVal(!!token ? (token === 1 || token === 5 ? 'ETH' : 'MATIC') : 'ETH');
  useEffect(() => {
    const fun = async () => {
      try {
        const res = await defaultProvider(daoid!).unwrap();
        setChainId(res?.data?.chain_id || 0);
        setLoading(true);
        const gnosis = new GnosisFetch(res?.data?.address!, res?.data?.chain_id!);
        const bal = await gnosis.getRecentTransactions();
        console.log('gnosis bal', bal);
        bal?.results && setData([...bal?.results?.slice(0, 7)]);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };
    fun();
  }, [daoid]);

  return (
    <Block className="transactions" style={{ padding: '27px 31px 17px 13px' }}>
      <Block.Header className="transactions__header">
        <Block.Title>Recent Transactions</Block.Title>
        {access && <Block.Link onClick={() => navigate(`/${daoid}/payments`)} />}
      </Block.Header>
      {data.length > 0 ? (
        <Block.Scrollable>
          <Skeleton
            className="transactions__list"
            component="ul"
            loading={loading}
            skeleton={<TransactionsSkeleton />}
          >
            {data?.map((val) => (
              <TransactionsItem
                key={val.id}
                transactionHash={val?.transactionHash}
                submissionDate={val?.submissionDate}
                value={val?.value}
                isExecuted={val?.isExecuted}
                chainId={chainId}
              />
            ))}
          </Skeleton>
        </Block.Scrollable>
      ) : (
        <div
          className="transactions__header"
          style={{
            marginTop: '20px',
            color: '#fdc087',
            padding: '90px 0',
            textAlign: 'center',
          }}
        >
          No recent transactions
        </div>
      )}
    </Block>
  );
};

export default Transactions;
