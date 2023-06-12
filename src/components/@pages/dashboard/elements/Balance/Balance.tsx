import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { GnosisFetch } from '@samudai_xyz/web3-sdk';
import { GnosisTypes } from '@samudai_xyz/web3-sdk';
import { ethers } from 'ethers';
import {
    changeTokenCurrency,
    selectAccess,
    selectAccessList,
    selectActiveDao,
    selectProvider,
    selectTokenCurrency,
} from 'store/features/common/slice';
import { selectUserData } from 'store/features/user/slice';
import { useLazyGetDefaultProviderQuery } from 'store/services/payments/payments';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import styles from 'components/@pages/dashboard/styles/Reviews.module.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TotalBalanceSkeleton from './BalanceSkeleton';
import '../../styles/Balance.scss';

const Balance: React.FC = (props = {}) => {
    const navigate = useNavigate();

    const [defaultProvider] = useLazyGetDefaultProviderQuery();
    // const user = useTypedSelector(selectUserData);
    const [fetchData, loading] = useRequest(async function () {});
    const providerEth = useTypedSelector(selectProvider);
    const { daoid } = useParams();
    const activeDAO = useTypedSelector(selectActiveDao);

    const [data, setData] = useState<string>('');
    const [token, setToken] = useState<string>('');
    const [fiatBalance, setFiatBalance] = useState<number>(0);
    const access =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
    const dispatch = useTypedDispatch();
    useEffect(() => {
        const fun = async () => {
            try {
                const res = await defaultProvider(daoid!, true).unwrap();
                const gnosis = new GnosisFetch(res.data?.address!, res.data?.chain_id!);
                const bal = await gnosis.getSafeBalance();
                const balance = bal as GnosisTypes.SafeBalanceUsdResponse[];
                dispatch(changeTokenCurrency({ tokenCurrency: res?.data?.chain_id || 0 }));
                if (balance[0] && balance[0].balance && balance[0].fiatBalance) {
                    let totalBal = 0;
                    balance.map((item) => (totalBal += parseFloat(item.fiatBalance)));
                    setData(ethers.utils.formatEther(balance[0].balance).toString().slice(0, 6));
                    setToken(
                        res?.data?.chain_id === 1 || res?.data?.chain_id === 5 ? 'ETH' : 'MATIC'
                    );
                    // setFiatBalance(balance[0].fiatBalance);
                    setFiatBalance(Math.round(totalBal * 100) / 100);
                }
            } catch (err) {
                console.error(err);
            }
        };
        fun();
    }, [daoid]);
    const tokenCurrency = useTypedSelector(selectTokenCurrency);
    return (
        <Block className="total-balance" data-analytics-parent="wallet_widget">
            <Block.Header>
                <Block.Title type="h4">Total Wallet Balance</Block.Title>
            </Block.Header>
            {!!data ? (
                <Block.Scrollable>
                    <Skeleton
                        className="total-balance__content"
                        loading={loading}
                        skeleton={<TotalBalanceSkeleton />}
                    >
                        <div className="total-balance__sum">
                            <h2 className="total-balance__sum-token">
                                {!!fiatBalance && fiatBalance.toLocaleString('en-US')}
                            </h2>
                            {/* <h2 className="total-balance__sum-token">{!!data && data}</h2> */}
                            {/* <h3 className="total-balance__sum-dollar">
                ${!!fiatBalance && fiatBalance.toLocaleString('en-US')}
              </h3> */}
                        </div>
                        <div className="total-balance__token">{'USD'}</div>
                    </Skeleton>
                </Block.Scrollable>
            ) : (
                <>
                    {access && (
                        <button
                            className={styles.reviewsPreviewBtn}
                            onClick={() => {
                                navigate(`/${daoid}/payments`);
                            }}
                            data-analytics-click="add_wallet_button"
                        >
                            <span>Add a wallet</span>
                        </button>
                    )}
                    {!access && (
                        <div
                            style={{
                                color: '#fdc087',
                                margin: '20px 0',
                                padding: '10px 0',
                                textAlign: 'center',
                            }}
                        >
                            <span>No Balance to show</span>
                        </div>
                    )}
                    <div></div>
                </>
            )}
        </Block>
    );
};

export default Balance;
