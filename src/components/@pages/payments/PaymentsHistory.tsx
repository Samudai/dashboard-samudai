import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PaymentsItemSkeleton } from './payments-item-skeleton';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisTypes, GnosisFetch } from '@samudai_xyz/web3-sdk';
import { ethers } from 'ethers';
import { selectProvider } from 'store/features/common/slice';
import {
    selectDefaultProvider,
    selectRefetch,
    selectSafeOwners,
    setRefetch,
} from 'store/features/payments/paymentsSlice';
import { awaitingPaymentObject, daoPaymentObject } from 'store/services/payments/model';
import {
    useAddPaymentsMutation,
    useLazyGetAwaitingPaymentByDaoQuery,
} from 'store/services/payments/payments';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import sendNotification from 'utils/notification/sendNotification';
import { getMemberId, getMemberIdfromAddress } from 'utils/utils';
import { selectAccount } from 'store/features/common/slice';
import './styles/PaymentsHistory.scss';
import Sprite from 'components/sprite';
import PaymentsTable from './PaymentsTable';
import { toast } from 'utils/toast';
import { TxHistoryObject, TxObject } from '@samudai_xyz/web3-sdk/dist/types/gnosis/utils/types';

const Tabs = {
    'Pending Payments': 'initiate',
    'Queued Payments': 'pending',
    'Transaction History': 'paid',
};

interface MetaTransactionData {
    to: string;
    value: string;
    data: string;
}

const PaymentsHistory: React.FC = () => {
    const [queuedTxnData, setQueuedTxnData] = useState<TxObject[]>([]);
    const [historyTxnData, setHistoryTxnData] = useState<TxHistoryObject[]>([]);
    const [loader, setLoader] = useState(false);
    const [awaitingPayments, setAwaitingPayments] = useState<awaitingPaymentObject[]>([]);
    const [selectedTxn, setSelectedTxn] = useState<awaitingPaymentObject[]>([]);
    const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>([]);
    const [paymentTab, setPaymentTab] = useState<string>('initiate');
    const [temp, setTemp] = useState<boolean>(false);

    const { daoid } = useParams();
    const providerEth = useTypedSelector(selectProvider);
    const defaultProvider = useTypedSelector(selectDefaultProvider);
    const account = useTypedSelector(selectAccount);
    const safeOwners = useTypedSelector(selectSafeOwners);
    const refetch = useTypedSelector(selectRefetch);
    const member_id = getMemberId();
    const dispatch = useTypedDispatch();

    const [getAwaitingPayments, { isLoading }] = useLazyGetAwaitingPaymentByDaoQuery();
    const [addPaymentTrigger] = useAddPaymentsMutation();

    const updateStatus = (txHash: string, status: string) => {
        const data: any = paymentsRes;
        data.map((item: any) => {
            if (item.transactionHash === txHash) {
                item.status = status;
            }
        });
        setPaymentsRes(data);
    };

    const fetchAwaitingPayments = async () => {
        try {
            const res = await getAwaitingPayments(daoid!).unwrap();
            if (res?.data) {
                setAwaitingPayments(res.data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const fetchData = async () => {
        if (defaultProvider) {
            setLoader(true);
            try {
                const gnosis = new GnosisFetch(defaultProvider.address, defaultProvider.chain_id);
                const queuedData = await gnosis.getQueuedPayments();
                const historyData = await gnosis.getTransactionHistory();
                setQueuedTxnData(queuedData || []);
                setHistoryTxnData(historyData || []);
            } catch (err) {
                console.log(err);
            } finally {
                setLoader(false);
            }
        }
    };

    const handleBatchTxInitiate = async () => {
        if (!selectedTxn) return;
        if (providerEth) {
            const connectedWallet = await providerEth.getSigner().getAddress();
            if (!safeOwners.includes(connectedWallet)) {
                toast(
                    'Failure',
                    5000,
                    'Unable to create transaction',
                    'You are not an owner of this safe'
                )();
                return;
            }
        }
        try {
            if (defaultProvider) {
                const chainId: number = await providerEth!
                    .getNetwork()
                    .then((network: any) => network.chainId);
                let transaction_hash:
                    | GnosisTypes.SafeTransactionResponse
                    | GnosisTypes.ErrorResponse = {} as GnosisTypes.SafeTransactionResponse;
                console.log(selectedTxn, defaultProvider, chainId);
                if (chainId === selectedTxn[0].provider.chain_id) {
                    const txData: MetaTransactionData[] = [{ to: '', value: '', data: '' }];
                    selectedTxn.map((tx: any) => {
                        const obj: MetaTransactionData = {
                            to: tx.receiver_address,
                            value: ethers.utils
                                .parseUnits(tx.payout_amount.toString(), 'ether')
                                .toString(),
                            data: '0x',
                        };
                        txData.push(obj);
                    });
                    txData.reverse();
                    txData.pop();
                    const sdkVale = new Gnosis(providerEth!, chainId);
                    transaction_hash = (await (sdkVale as Gnosis).createBatchTx(
                        txData,
                        defaultProvider.address,
                        account!
                    )) as GnosisTypes.SafeTransactionResponse;
                    const date = new Date().toISOString();
                    selectedTxn.map((tx: any) => {
                        const payload = {
                            payment: {
                                sender: tx?.provider?.address,
                                sender_safe_owner: safeOwners,
                                receiver: tx?.receiver_address, //TODO fetch UUID of receive from backend
                                value: {
                                    currency: tx?.payout_currency,
                                    amount: tx?.payout_amount.toString(),
                                    contract_address: tx?.token_address || '',
                                },
                                dao_id: daoid!,
                                safe_transaction_hash: transaction_hash.safeTxHash || '',
                                payment_type: tx?.provider?.provider_type,
                                initiated_at: date,
                                created_by: member_id,
                                status:
                                    tx?.provider?.provider_type === 'wallet' ? 'paid' : 'pending',
                                chain_id: tx?.provider?.chain_id,
                                payout_id: tx?.payout_id,
                                link_type: tx?.link_type,
                                job_id: tx?.link_type === 'task' ? tx?.job_id : '',
                                bounty_id: tx?.link_type === 'bounty' ? tx?.bounty_id : '',
                                type: tx?.type,
                            },
                        };
                        addPaymentTrigger(payload)
                            .unwrap()
                            .then(async (res) => {
                                const receiver = await getMemberIdfromAddress(
                                    res.data!.data.receiver
                                );
                                sendNotification({
                                    to: [daoid!],
                                    for: NotificationsEnums.NotificationFor.ADMIN,
                                    from: member_id,
                                    origin: '/payments',
                                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                                    metadata: {
                                        id: res.data?.data?.payment_id,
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
                            });
                    });
                    fetchData();
                    fetchAwaitingPayments();
                    toast('Success', 3000, 'Payment initiated successfully', '')();
                } else {
                    return;
                }
            }
        } catch (err: any) {
            console.log(err);
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    useEffect(() => {
        fetchData();
    }, [defaultProvider, daoid]);

    useEffect(() => {
        fetchAwaitingPayments();
    }, [daoid]);

    useEffect(() => {
        if (refetch) {
            fetchData();
            fetchAwaitingPayments();
            dispatch(setRefetch(false));
        }
    }, [refetch]);

    return (
        <>
            <div className="payments-history">
                <header className="payments-history__header">
                    <TabNavigation className="payments-history__header-nav">
                        {Object.entries(Tabs).map(([name, tab]) => (
                            <TabNavigation.Button
                                key={tab}
                                active={paymentTab === tab}
                                onClick={() => setPaymentTab(tab)}
                            >
                                {name}
                            </TabNavigation.Button>
                        ))}
                    </TabNavigation>
                    <Button
                        disabled={selectedTxn.length === 0}
                        color="green"
                        onClick={handleBatchTxInitiate}
                    >
                        <span>Add to Batch</span>
                    </Button>
                </header>

                {Tabs['Queued Payments'] === paymentTab && (
                    <>
                        {queuedTxnData.length === 0 && !loader && (
                            <div className="payments-empty">
                                <Sprite
                                    className="payments-empty__img"
                                    url="/img/sprite.svg#money-send-gray"
                                />

                                <p className="payments-empty__text">
                                    {Tabs['Queued Payments'] === paymentTab
                                        ? 'Inititate a Transaction to view Queued Payments'
                                        : 'Nothing to view here in Transaction History'}
                                </p>
                            </div>
                        )}
                        {loader && (
                            <ul className="payments-loading">
                                {[1, 2, 3, 4, 5].map((index) => (
                                    <li className="payments-loading__item" key={index}>
                                        <PaymentsItemSkeleton />
                                    </li>
                                ))}
                            </ul>
                        )}
                        {queuedTxnData.length > 0 && !loader && (
                            <PaymentsTable
                                className="payments-history__table"
                                queuedData={queuedTxnData}
                                historyData={historyTxnData}
                                updateStatus={updateStatus}
                                upcoming={Tabs['Queued Payments'] === paymentTab}
                                awaiting={Tabs['Pending Payments'] === paymentTab}
                                setTemp={setTemp}
                                temp={temp}
                            />
                        )}
                    </>
                )}

                {Tabs['Transaction History'] === paymentTab && (
                    <>
                        {historyTxnData.length === 0 && !loader && (
                            <div className="payments-empty">
                                <Sprite
                                    className="payments-empty__img"
                                    url="/img/sprite.svg#money-send-gray"
                                />

                                <p className="payments-empty__text">
                                    {Tabs['Queued Payments'] === paymentTab
                                        ? 'Inititate a Transaction to view Queued Payments'
                                        : 'Nothing to view here in Transaction History'}
                                </p>
                            </div>
                        )}
                        {loader && (
                            <ul className="payments-loading">
                                {[1, 2, 3, 4, 5].map((index) => (
                                    <li className="payments-loading__item" key={index}>
                                        <PaymentsItemSkeleton />
                                    </li>
                                ))}
                            </ul>
                        )}
                        {historyTxnData.length > 0 && !loader && (
                            <PaymentsTable
                                className="payments-history__table"
                                queuedData={queuedTxnData}
                                historyData={historyTxnData}
                                updateStatus={updateStatus}
                                upcoming={Tabs['Queued Payments'] === paymentTab}
                                awaiting={Tabs['Pending Payments'] === paymentTab}
                                setTemp={setTemp}
                                temp={temp}
                            />
                        )}
                    </>
                )}

                {Tabs['Pending Payments'] === paymentTab && (
                    <>
                        {awaitingPayments.length === 0 && !isLoading && (
                            <div className="payments-empty">
                                <Sprite
                                    className="payments-empty__img"
                                    url="/img/sprite.svg#money-send-gray"
                                />

                                <p className="payments-empty__text">
                                    There are no Pending Payments.
                                </p>
                            </div>
                        )}
                        {isLoading && (
                            <ul className="payments-loading">
                                {[1, 2, 3, 4, 5].map((index) => (
                                    <li className="payments-loading__item" key={index}>
                                        <PaymentsItemSkeleton />
                                    </li>
                                ))}
                            </ul>
                        )}
                        {awaitingPayments.length > 0 && !isLoading && (
                            <PaymentsTable
                                className="payments-history__table"
                                awaitingData={awaitingPayments}
                                queuedData={queuedTxnData}
                                historyData={historyTxnData}
                                updateStatus={updateStatus}
                                awaiting={Tabs['Pending Payments'] === paymentTab}
                                upcoming={Tabs['Queued Payments'] === paymentTab}
                                setTemp={setTemp}
                                temp={temp}
                                selectedTxn={selectedTxn}
                                setSelectedTxn={setSelectedTxn}
                            />
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default PaymentsHistory;
