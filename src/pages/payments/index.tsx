import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Provider } from '@samudai_xyz/gateway-consumer-types';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { changeDaoId, selectAccessList, selectActiveDao } from 'store/features/common/slice';
import { addChainList, addProvider, addWallet } from 'store/features/payments/paymentsSlice';
import { useGetChainListQuery, useGetProviderQuery } from 'store/services/payments/payments';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PaymentsHistory from 'components/@pages/payments/PaymentsHistory';
import PaymentsProviders from 'components/@pages/payments/PaymentsProviders';
import 'components/@pages/payments/styles/PaymentsSelect.scss';
import Breadcrumbs from 'components/breadcrumbs';
import Head from 'ui/head';
import './payments.scss';

const Payments: React.FC = (props) => {
    const activeDao = useTypedSelector(selectActiveDao);
    const { daoid } = useParams();
    const dispatch = useTypedDispatch();
    const { data, isSuccess, refetch } = useGetProviderQuery(daoid!);
    const navigate = useNavigate();
    const accessActiveDao =
        useTypedSelector(selectAccessList)?.[daoid!] === AccessEnums.AccessType.MANAGE_DAO;
    const { data: chainList, isSuccess: isChainListSuccess } = useGetChainListQuery();
    const fetchProviderAndWallets = useCallback(() => {
        const wallets: Provider[] = [];
        const providers: Provider[] = [];

        if (isSuccess && data?.data?.data) {
            if (data?.data?.data.length === 0) {
                dispatch(addWallet(wallets));
                dispatch(addProvider(providers));
                return;
            }
            data?.data?.data.forEach((item) => {
                item.provider_type === 'wallet' ? wallets.push(item) : providers.push(item);
            });
        }

        dispatch(addWallet(wallets));
        dispatch(addProvider(providers));
        dispatch(addChainList(chainList?.data || []));
        dispatch(changeDaoId({ daoid: daoid! }));
    }, [data, dispatch, isSuccess, chainList, daoid]);

    useEffect(() => {
        if (!accessActiveDao || !activeDao) navigate(`/${daoid}/dashboard/1`); // Uncomment
    }, [daoid, activeDao]);

    useEffect(() => {
        refetch();
        fetchProviderAndWallets();
    }, [daoid, fetchProviderAndWallets]);

    return (
        <div className="page-payments" data-analytics-page="payments">
            <Head breadcrumbs={[{ name: 'Workspace' }, { name: 'Payments' }]}>
                <div className="page-payments__head">
                    <Head.Title title="Payments" />
                </div>
            </Head>
            <div className="container page-payments__container">
                <div className="page-payments__hr">
                    <PaymentsProviders />
                    {/* <PaymentsWallets /> */}
                </div>
                <PaymentsHistory />
            </div>
        </div>
    );
};

export default Payments;
