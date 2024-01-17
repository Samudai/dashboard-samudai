import {
    addWallet,
    addProvider,
    addChainList,
    addDefaultProvider,
    providerList,
    addSafeOwners,
    selectDefaultProvider,
    setRefetch,
    selectMemberData,
    addMemberData,
} from 'store/features/payments/paymentsSlice';
import {
    useLazyGetChainListQuery,
    useLazyGetProviderQuery,
    useLazyGetDefaultProviderQuery,
    useAddPaymentsMutation,
    useChangeDefaultMutation,
    useAddProviderMutation,
    useDeleteProviderMutation,
    useUpdatePaymentStatusMutation,
} from 'store/services/payments/payments';
import {
    NotificationsEnums,
    Payment,
    PaymentEnums,
    Provider,
    addPaymentsRequest,
} from '@samudai_xyz/gateway-consumer-types';
import { useParams } from 'react-router-dom';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { getMemberId, getMemberIdfromAddress } from 'utils/utils';
import { selectAccount, selectActiveDao, selectProvider } from 'store/features/common/slice';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { Gnosis, GnosisFetch } from '@samudai_xyz/web3-sdk';
import { TxObject } from '@samudai_xyz/web3-sdk/dist/types/gnosis/utils/types';
import { useCompleteProjectPayoutMutation } from 'store/services/projects/totalProjects';
import { useCompleteJobPayoutMutation } from 'store/services/jobs/totalJobs';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';

export const usePayments = () => {
    const { daoid } = useParams();
    const activeDao = useTypedSelector(selectActiveDao);
    const providers = useTypedSelector(providerList);
    const providerEth = useTypedSelector(selectProvider);
    const defaultProvider = useTypedSelector(selectDefaultProvider);
    const account = useTypedSelector(selectAccount);
    const memberData = useTypedSelector(selectMemberData);
    const dispatch = useTypedDispatch();
    const member_id = getMemberId();

    const [getChainList] = useLazyGetChainListQuery();
    const [getProviders] = useLazyGetProviderQuery();
    const [getDefaultProvider] = useLazyGetDefaultProviderQuery();
    const [addPaymentTrigger] = useAddPaymentsMutation();
    const [changeDefault] = useChangeDefaultMutation();
    const [addProviderApi] = useAddProviderMutation();
    const [deleteProvider] = useDeleteProviderMutation();
    const [updatePaymentStatus] = useUpdatePaymentStatusMutation();
    const [completeProjectPayout] = useCompleteProjectPayoutMutation();
    const [completeJobPayout] = useCompleteJobPayoutMutation();
    const [getMember] = useGetMemberByIdMutation();

    const fetchMemberDataFromAddress = async (walletAddress: string) => {
        if (memberData[walletAddress]) {
            return memberData[walletAddress];
        }

        const res = await getMember({
            member: {
                type: 'wallet_address',
                value: walletAddress,
            },
        })
            .unwrap()
            .then((res) => res.data?.member);

        if (res) {
            const newData = { ...memberData };
            newData[walletAddress] = res;
            dispatch(addMemberData(newData));
        }

        return res;
    };

    const fetchProviderAndWallets = async () => {
        try {
            const providersData = await getProviders(daoid!).unwrap();
            if (providersData?.data?.data) {
                const wallets: Provider[] = [];
                const providers: Provider[] = [];
                providersData?.data?.data.forEach((item) => {
                    item.provider_type === 'wallet' ? wallets.push(item) : providers.push(item);
                });
                console.log(providers, wallets);
                dispatch(addWallet(wallets));
                dispatch(addProvider(providers));
            }
        } catch (err) {
            console.log(err);
        }
    };

    const fetchChainList = async () => {
        try {
            const chainListData = await getChainList().unwrap();
            if (chainListData?.data) {
                dispatch(addChainList(chainListData?.data));
            }
        } catch (err) {
            console.log(err);
        }
    };

    const fetchDefaultProvider = async () => {
        try {
            const defaultProviderData = await getDefaultProvider(daoid!).unwrap();
            if (defaultProviderData?.data) {
                dispatch(addDefaultProvider(defaultProviderData.data));
                if (providerEth) {
                    try {
                        const sdk = new Gnosis(providerEth, defaultProviderData.data.chain_id);
                        const safeOwners = await sdk?.getSafeOwners(
                            defaultProviderData.data.address
                        );
                        dispatch(addSafeOwners(safeOwners || []));
                    } catch (err) {
                        console.log(err);
                    }
                }
            }
        } catch (err) {
            console.log(err);
        }
    };

    const changeDefaultProvider = async (itemId: string) => {
        try {
            await changeDefault({
                providerId: itemId!,
                daoId: daoid!,
            });
            fetchDefaultProvider();
            sendNotification({
                to: [daoid!],
                for: NotificationsEnums.NotificationFor.ADMIN,
                from: getMemberId(),
                by: NotificationsEnums.NotificationCreatedby.MEMBER,
                metadata: {
                    id: itemId,
                    redirect_link: `/${daoid!}/payments`,
                },
                type: NotificationsEnums.SocketEventsToServicePayment.DEFAULT_PROVIDER_CHANGED,
            });
        } catch (err) {
            console.log(err);
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    const handleAddProvider = async (provider: {
        provider_type: string;
        chain_id: number;
        address: string;
        name: string;
    }) => {
        const payload = {
            ...provider,
            dao_id: activeDao!,
            created_by: getMemberId(),
            is_default: providers.length === 0,
        };
        try {
            const res = await addProviderApi({ provider: payload }).unwrap();
            fetchProviderAndWallets();
            if (res?.data?.provider_id) {
                sendNotification({
                    to: [daoid!],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: getMemberId(),
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: res.data.provider_id,
                        redirect_link: `/${daoid!}/payments`,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment.PROVIDER_ADDED,
                });
            }
            toast('Success', 5000, 'Provider added successfully', '')();
        } catch (err) {
            console.log(err);
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    const handleDeleteProvider = async (providerId: string) => {
        try {
            await deleteProvider(providerId);
            fetchProviderAndWallets();
            toast('Success', 5000, 'Provider deleted successfully', '')();
        } catch (err) {
            console.log(err);
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    const handleAddPayment = async (payment: addPaymentsRequest) => {
        await addPaymentTrigger(payment)
            .unwrap()
            .then(async (res) => {
                console.log(res);
                const receiver = await getMemberIdfromAddress(res.data!.data.receiver);
                dispatch(setRefetch(true));
                toast('Success', 5000, 'Payment initiated successfully', '')();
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

    const handleExecute = async (queuedData: TxObject, payment?: Payment) => {
        if (providerEth && defaultProvider) {
            try {
                const sdk = new Gnosis(providerEth, defaultProvider.chain_id);
                await sdk.executeTransaction(queuedData?.safeTxHash, defaultProvider?.address);
                dispatch(setRefetch(true));
                toast('Success', 5000, 'Transaction Executed', '')();

                if (payment) {
                    await updatePaymentStatus({
                        paymentId: payment.payment_id,
                        status: PaymentEnums.PaymentStatus.PAID,
                        completedAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                    });
                    if (payment.payout_id) {
                        if (payment.type === 'Job') {
                            await completeJobPayout(payment.payout_id);
                        } else {
                            await completeProjectPayout(payment.payout_id);
                        }
                    }
                }

                sendNotification({
                    to: [daoid!],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: getMemberId(),
                    origin: '/payments/complete',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: queuedData.safeTxHash,
                        redirect_link: `/${daoid!}/payments`,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .PAYMENT_COMPLETED_NOTIFICATION,
                });

                sendNotification({
                    to: queuedData.transactionDetails.map((item) => item.walletAddress),
                    for: NotificationsEnums.NotificationFor.MEMBER,
                    from: getMemberId(),
                    origin: '/payments/complete',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: queuedData.safeTxHash,
                        redirect_link: `/${daoid!}/payments`,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .CONTRIBUTOR_PAYMENT_RECEIVED,
                });
            } catch (err) {
                toast('Failure', 5000, 'Something went wrong', '')();
                console.log(err);
            }
        }
    };

    const handleApprove = async (queuedData: TxObject, payment?: Payment) => {
        if (providerEth && defaultProvider) {
            try {
                const sdk = new Gnosis(providerEth, defaultProvider.chain_id);
                await sdk.confirmTransaction(queuedData?.safeTxHash, defaultProvider?.address);
                dispatch(setRefetch(true));
                sendNotification({
                    to: [payment?.sender || ''],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: member_id,
                    origin: '/payments',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: payment?.payment_id || '',
                        redirect_link: `/${daoid!}/payments`,
                        // id: paymentMock.payment_id,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment.SIGNING_PAYMENT,
                });
                toast('Success', 5000, 'Transaction Confirmed', '')();
            } catch (err) {
                toast('Failure', 5000, 'Something went wrong', '')();
                console.log(err);
            }
        }
    };

    const handleReject = async (queuedData: TxObject) => {
        if (providerEth && defaultProvider && account) {
            try {
                const sdk = new Gnosis(providerEth, defaultProvider.chain_id);
                await sdk.rejectTransaction(defaultProvider?.address, queuedData.nonce, account);
                dispatch(setRefetch(true));
                toast('Success', 5000, 'Transaction Rejected', '')();
            } catch (err) {
                toast('Failure', 5000, 'Something went wrong', '')();
                console.log(err);
            }
        }
    };

    const handleNudge = async (type: 'reject' | 'approve', queuedData: TxObject) => {
        if (defaultProvider && queuedData) {
            try {
                const gnosis = new GnosisFetch(defaultProvider.address, defaultProvider.chain_id);
                const res = await gnosis.getOwnersNeedToBeNudged(queuedData.confirmations);
                if (res) {
                    sendNotification({
                        to: res,
                        for: NotificationsEnums.NotificationFor.MEMBER,
                        from: getMemberId(),
                        origin: '/payments',
                        by: NotificationsEnums.NotificationCreatedby.MEMBER,
                        metadata: {
                            id: queuedData.safeTxHash || '',
                            redirect_link: `/${daoid!}/payments`,
                        },
                        type:
                            type === 'reject'
                                ? NotificationsEnums.SocketEventsToServicePayment.REJECT_TXN_NUDGE
                                : NotificationsEnums.SocketEventsToServicePayment.ACCEPT_TXN_NUDGE,
                    });
                }
                toast('Success', 5000, 'Transaction Nudged', '')();
            } catch (err) {
                toast('Failure', 5000, 'Something went wrong', '')();
                console.log(err);
            }
        }
    };

    return {
        fetchChainList,
        fetchProviderAndWallets,
        fetchDefaultProvider,
        handleAddPayment,
        changeDefaultProvider,
        handleAddProvider,
        handleDeleteProvider,
        handleApprove,
        handleExecute,
        handleReject,
        handleNudge,
        fetchMemberDataFromAddress,
    };
};
