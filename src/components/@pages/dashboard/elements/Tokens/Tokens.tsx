import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { GnosisFetch } from '@samudai_xyz/web3-sdk';
import { GnosisTypes } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import { ethers } from 'ethers';
import {
  changeTokenCurrency,
  selectActiveDao,
  selectProvider,
} from 'store/features/common/slice';
import { useLazyGetDefaultProviderQuery } from 'store/services/payments/payments';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TokensItem from './TokensItem';
import TokensSkeleton from './TokensSkeleton';
import '../../styles/Tokens.scss';

const Tokens: React.FC = () => {
  const [defaultProvider] = useLazyGetDefaultProviderQuery();
  // const user = useTypedSelector(selectUserData);
  // const [fetchData, loading] = useRequest(async function () {});

  const dispatch = useTypedDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const providerEth = useTypedSelector(selectProvider);
  const activeDAO = useTypedSelector(selectActiveDao);
  const { daoid } = useParams();

  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await defaultProvider(daoid!,true).unwrap();
        setLoading(true);
        const gnosis = new GnosisFetch(res.data?.address!, res.data?.chain_id!);
        const bal = await gnosis.getSafeBalance();
        console.log(bal);
        const balance = bal as GnosisTypes.SafeBalanceUsdResponse[];
        console.log('token', balance);
        if (!!bal) {
          console.log('balance', balance);
          balance.sort(
            ({ fiatBalance: a }, { fiatBalance: b }) => parseFloat(b) - parseFloat(a)
          );
          setData([{ 1: 'token', 2: 'Price', 3: 'Balance', title: true }, ...balance]);
          console.log('useData', data);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fun();
  }, [daoid]);

  return (
    <Block className="tokens">
      <Block.Header>
        <Block.Title>Tokens</Block.Title>
      </Block.Header>
      {data.length > 0 ? (
        <Block.Scrollable className="tokens__content">
          <Skeleton
            className="tokens__list"
            component="ul"
            loading={false}
            skeleton={<TokensItem />}
          >
            {data.length > 1 && data.map(TokensItem)}
          </Skeleton>
        </Block.Scrollable>
      ) : (
        <div
          style={{
            color: '#fdc087',
            margin: '20px 0',
            padding: '90px 0',
            textAlign: 'center',
          }}
        >
          <span>No tokens to show</span>
        </div>
      )}
    </Block>
  );
};

export default Tokens;
