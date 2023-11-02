import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Provider } from '@samudai_xyz/gateway-consumer-types';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { changeDaoId, selectAccessList, selectActiveDao } from 'store/features/common/slice';
import { addChainList, addProvider, addWallet } from 'store/features/payments/paymentsSlice';
import {
    useAddPaymentsMutation,
    useGetChainListQuery,
    useGetProviderQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PaymentsHistory from 'components/@pages/payments/PaymentsHistory';
import PaymentsProviders from 'components/@pages/payments/PaymentsProviders';
import AddPayment from 'components/@pages/payments/popups/AddPayment';
import 'components/@pages/payments/styles/PaymentsSelect.scss';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import Head from 'ui/head';
import sendNotification from 'utils/notification/sendNotification';
import { getMemberId, getMemberIdfromAddress } from 'utils/utils';
import './payments.scss';

const Payments: React.FC = (props) => {
    const activeDao = useTypedSelector(selectActiveDao);
    const { daoid } = useParams();
    const dispatch = useTypedDispatch();
    const { data, isSuccess, refetch } = useGetProviderQuery(daoid!);
    const navigate = useNavigate();
    const member_id = getMemberId();
    const AccessList = useTypedSelector(selectAccessList);
    const accessActiveDao =
        AccessList?.[daoid!]?.includes(AccessEnums.AccessType.MANAGE_DAO) ||
        AccessList?.[daoid!]?.includes(AccessEnums.AccessType.MANAGE_PAYMENT);
    const [addPaymentTrigger, { isLoading }] = useAddPaymentsMutation();
    const { data: chainList, isSuccess: isChainListSuccess } = useGetChainListQuery();
    const addPayment = usePopup();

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

    const handleAddPayment = (payment: any) => {
        addPaymentTrigger(payment)
            .unwrap()
            .then(async (res) => {
                console.log(res);
                const receiver = await getMemberIdfromAddress(res.data!.data.receiver);
                sendNotification({
                    to: [activeDao],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: member_id,
                    origin: '/payments',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: res.data?.data?.payment_id || '',
                        // id: paymentMock.payment_id,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .PAYMENT_CREATED_NOTIFICATION,
                });

                sendNotification({
                    to: [receiver],
                    for: NotificationsEnums.NotificationFor.MEMBER,
                    from: member_id,
                    origin: '/payments',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: res.data!.data.payment_id!,
                        redirect_link: `/${daoid!}/payments`,
                        // id: paymentMock.payment_id,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .PAYMENT_CREATED_TO_CONTRIBUTOR_NOTIFICATION,
                });

                sendNotification({
                    to: payment.payment.sender_safe_owner,
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: member_id,
                    origin: '/payments',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: res.data!.data.payment_id!,
                        redirect_link: `/${daoid!}/payments`,
                        // id: paymentMock.payment_id,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment.FIRST_SIGNING_PAYMENT,
                });
            });
    };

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
                <div className="page-payments__head" data-analytics-parent="payments_header">
                    <Head.Title title="Payments" />

                    <Button
                        onClick={addPayment.open}
                        color="green"
                        data-analytics-click="create_new_payment_btn"
                    >
                        <PlusIcon />
                        <span>New Payment</span>
                    </Button>
                </div>
            </Head>
            <div className="container page-payments__container">
                <div className="page-payments__hr" data-analytics-parent="payments_provider">
                    <PaymentsProviders />
                    {/* <PaymentsWallets /> */}
                </div>
                <div data-analytics-parent="payments_history">
                    <PaymentsHistory />
                </div>
            </div>

            <PopupBox active={addPayment.active} onClose={addPayment.toggle}>
                <AddPayment onSubmit={handleAddPayment} onClose={addPayment.toggle} />
            </PopupBox>
        </div>
    );
};

export default Payments;
