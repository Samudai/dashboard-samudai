import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PaymentsItemSkeleton } from './payments-item-skeleton';
import { alchemy } from './utils/Alchemy';
import { NotificationsEnums, awaitingPaymentObject } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisFetch } from '@samudai_xyz/web3-sdk';
import { BigNumber, ethers } from 'ethers';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { providerList } from 'store/features/payments/paymentsSlice';
import { daoPaymentObject } from 'store/services/payments/model';
import {
    useAddPaymentsMutation,
    useLazyGetDefaultProviderQuery,
} from 'store/services/payments/payments';
import {
    useGetAwaitingPaymentByDaoQuery,
    useGetPaymentByDaoQuery,
} from 'store/services/payments/payments';
import { useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import sendNotification from 'utils/notification/sendNotification';
import { getMemberId, getMemberIdfromAddress } from 'utils/utils';
import PaymentsTable from './PaymentsTable';
import { selectAccount } from 'store/features/common/slice';
import './styles/PaymentsHistory.scss';

const Tabs = {
    'Pending Payments': 'initiate',
    'Queued Payments': 'pending',
    'Transaction History': 'paid',
};

const PaymentsHistory: React.FC = () => {
    const { daoid } = useParams();
    const [selectedTxn, setSelectedTxn] = useState<awaitingPaymentObject[]>([]);
    const activeDao = useTypedSelector(selectActiveDao);
    const providerEth: any = useTypedSelector(selectProvider);
    const {
        data: paymentsData,
        isSuccess,
        isLoading: isLoadingData,
    } = useGetPaymentByDaoQuery(daoid!, { skip: !daoid });
    const {
        data: awaitingPaymentsData,
        isSuccess: isAwaitingSuccess,
        isLoading: isPaymentLoadingData,
        refetch: refetchAwaitingPayments,
    } = useGetAwaitingPaymentByDaoQuery(daoid!, { skip: !daoid });
    const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>([]);
    const [paymentTab, setPaymentTab] = useState<string>('initiate');
    const [temp, setTemp] = useState<boolean>(false);
    const providers: any = useTypedSelector(providerList);
    const [getDefaultProvider] = useLazyGetDefaultProviderQuery();
    const [payments, setPayments] = useState<any>([]);
    const [awaitingPayments, setAwaitingPayments] = useState<any>([]);
    const [addPaymentTrigger] = useAddPaymentsMutation();
    const member_id = getMemberId();
    const account = useTypedSelector(selectAccount);

    // console.log('payment history', providers);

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
                        id: res.data!.data.payment_id!,
                        redirect_link: `/${daoid!}/payments`,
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

    const transactionData = (
        gnosisTransactions: any,
        pendingTransactions: any,
        paymentType: any,
        chainId: any,
        safeAddress: any
    ) => {
        const a: any = {};
        // const b: any = {};
        console.log('payment trns', gnosisTransactions);
        const paymentData: any = [];
        const alchemyObj = alchemy(chainId);

        const sdk = new Gnosis(providerEth!, chainId);

        const coins: any = {};
        gnosisTransactions.results.map((item: any) => {
            const amountDetails = {
                amount: '',
                to: '',
                from: '',
                transactionHash: '',
                tokenInfo: {
                    address: '',
                    decimals: 0,
                    logoUri: '',
                    name: '',
                    symbol: '',
                    type: '',
                },
            };
            const paymentObj = {
                executor: '',
                executionDate: '',
                confirmations: '',
                safeTxHash: '',
                transactionHash: '',
                confirmationsRequired: '',
                submissionDate: '',
                isSuccessful: false,
                txType: '',
                isExecuted: false,
                amountDetails: amountDetails,
                extras: '',
                status: '',
                paymentType: paymentType,
                chainId: chainId,
                safeAddress: safeAddress,
                paymentId: '',
                received: false,
            };

            if (item?.transfers?.[0]?.to === safeAddress && item?.isExecuted) {
                console.log('payment incoming', item);
                return;
            }

            a[item.txType] = 'item';
            if (item?.isExecuted) {
                paymentObj.executor = item?.executor;
                paymentObj.executionDate = item?.executionDate;
                paymentObj.confirmations = item?.confirmations?.map((signer: any) => signer.owner);
                paymentObj.safeTxHash = item?.safeTxHash;
                paymentObj.transactionHash = item?.transactionHash
                    ? item?.transactionHash
                    : item?.txHash;
                paymentObj.confirmationsRequired = item?.confirmationsRequired;
                paymentObj.submissionDate = item?.submissionDate;
                paymentObj.isExecuted = item?.isExecuted;
                paymentObj.isSuccessful = item?.isSuccessful;
                paymentObj.txType = item?.txType;

                amountDetails.to = item?.transfers?.[0]?.to;
                amountDetails.from = item?.transfers?.[0]?.from;
                amountDetails.tokenInfo = { ...item?.transfers?.[0]?.tokenInfo };
                paymentObj.status = 'paid';
                if (item?.transfers?.[0]?.tokenInfo?.decimals) {
                    amountDetails.amount = ethers.utils.formatUnits(
                        BigNumber.from(item.transfers[0].value),
                        item.transfers[0].tokenInfo.decimals
                    );
                } else {
                    // console.log('payment outlier', item);
                }
                paymentObj.amountDetails = amountDetails;
            } else if (item.txType === 'ETHEREUM_TRANSACTION') {
                if (item.transfers[0].type === 'ERC20_TRANSFER') {
                    if (item?.transfers?.[0]?.blockNumber) {
                        paymentObj.status = 'paid';
                        paymentObj.received = true;
                        amountDetails.to = item.transfers[0].to;
                        paymentObj.txType = item?.txType;

                        amountDetails.from = item.transfers[0].from;
                        if (!item.transfers[0].from) return;
                        amountDetails.tokenInfo = { ...item.transfers[0].tokenInfo };
                        amountDetails.amount = ethers.utils.formatUnits(
                            BigNumber.from(item.transfers[0].value),
                            item.transfers[0].tokenInfo.decimals
                        );
                        paymentObj.amountDetails = amountDetails;
                        paymentObj.safeTxHash = item?.safeTxHash;
                        paymentObj.transactionHash = item?.txHash;
                        paymentObj.isSuccessful = true;
                        paymentObj.isExecuted = true;
                        paymentObj.status = 'paid';
                        paymentObj.executionDate = item?.executionDate;
                        paymentObj.extras = item;
                        paymentObj.submissionDate = item?.executionDate;
                        // console.log('payment incomplete', item);
                        paymentData.push(paymentObj);
                        return;
                    } else {
                        amountDetails.to = item.transfers[0].to;
                        paymentObj.confirmations = item?.confirmations?.map(
                            (signer: any) => signer.owner
                        );
                        paymentObj.txType = item?.txType;

                        paymentObj.confirmationsRequired = item?.confirmationsRequired;
                        amountDetails.from = item.transfers[0].from;
                        if (!item.transfers[0].from) return;
                        amountDetails.tokenInfo = { ...item.transfers[0].tokenInfo };
                        amountDetails.amount = ethers.utils.formatUnits(
                            BigNumber.from(item.transfers[0].value),
                            item.transfers[0].tokenInfo.decimals
                        );
                        paymentObj.amountDetails = amountDetails;
                        paymentObj.isExecuted = item?.isExecuted;
                        paymentObj.safeTxHash = item?.safeTxHash;
                        paymentObj.isSuccessful = false;
                        paymentObj.isExecuted = false;
                        paymentObj.status = 'pending';
                        paymentObj.executionDate = item?.executionDate;
                        paymentObj.extras = item;
                        paymentObj.submissionDate = item?.submissionDate;
                        // console.log('payment incomplete', item);

                        // paymentData.push(paymentObj);
                        return;
                    }
                } else {
                    // console.log('payment outlier', item);
                }
            } else {
                // console.log('payment outlier', item);
            }

            if (item.txType === 'MULTISIG_TRANSACTION') {
                // a[item?.transfers?.[0]?.type] = 'item';
                if (item?.dataDecoded?.method === 'transfer') {
                    // console.log('payment decoded', item);
                    paymentObj.safeTxHash = item?.safeTxHash;

                    amountDetails.to = item?.dataDecoded?.parameters?.[0]?.value;
                    amountDetails.amount = item?.dataDecoded?.parameters?.[1]?.value;
                    amountDetails.tokenInfo.address = item?.to;
                    amountDetails.from = safeAddress;
                    // amountDetails.tokenInfo = { ...item?.transfers?.[0]?.tokenInfo };
                    paymentObj.txType = item?.txType;
                    paymentObj.submissionDate = item?.submissionDate;
                    paymentObj.confirmations = item?.confirmations?.map(
                        (signer: any) => signer.owner
                    );

                    paymentObj.confirmationsRequired = item?.confirmationsRequired;
                    if (item?.transfers?.[0]?.tokenInfo?.decimals) {
                        amountDetails.amount = ethers.utils.formatUnits(
                            BigNumber.from(item?.transfers?.[0]?.value),
                            item?.transfers?.[0]?.tokenInfo?.decimals
                        );
                    } else if (coins[item.to]) {
                        amountDetails.tokenInfo = coins[item.to];
                    } else {
                        const fn = async () => {
                            const coin = await alchemyObj.core.getTokenMetadata(item.to);
                            const coinDetails = {
                                logoUri: coin.logo || '',
                                name: coin.name || '',
                                symbol: coin.symbol || '',
                                decimals: coin.decimals || 0,
                                address: item.to || '',
                                type: '',
                            };
                            coins[item.to] = coinDetails;
                            amountDetails.tokenInfo = coinDetails;
                            amountDetails.to = item?.dataDecoded?.parameters?.[0]?.value;

                            amountDetails.amount = ethers.utils.formatUnits(
                                BigNumber.from(item?.dataDecoded?.parameters?.[1]?.value),
                                coinDetails?.decimals
                            );
                        };
                        fn();
                    }
                    paymentObj.amountDetails = amountDetails;
                } else if (item?.transfers?.[0]?.type === 'ETHER_TRANSFER') {
                    amountDetails.to = item.transfers[0].to;
                    amountDetails.from = item.transfers[0].from;
                    paymentObj.safeTxHash = item?.safeTxHash;
                    amountDetails.tokenInfo.symbol = 'ETH';
                    paymentObj.submissionDate = item?.submissionDate;
                    amountDetails.tokenInfo.decimals = 18;
                    amountDetails.tokenInfo.name = 'Ethereum';
                    amountDetails.amount = ethers.utils.formatUnits(
                        BigNumber.from(item.transfers[0].value),
                        18
                    );
                    paymentObj.txType = item?.txType;
                    paymentObj.amountDetails = amountDetails;
                } else if (item.transfers?.[0]?.type === 'ERC20_TRANSFER') {
                    amountDetails.to = item.transfers[0].to;
                    amountDetails.from = item.transfers[0].from;
                    amountDetails.tokenInfo = { ...item.transfers[0].tokenInfo };
                    amountDetails.amount = ethers.utils.formatUnits(
                        BigNumber.from(item.transfers[0].value),
                        item.transfers[0].tokenInfo.decimals
                    );
                    paymentObj.safeTxHash = item?.safeTxHash;
                    paymentObj.amountDetails = amountDetails;
                    paymentData.push(paymentObj);
                } else if (item?.dataDecoded?.length) {
                    paymentObj.safeTxHash = item?.safeTxHash;
                    amountDetails.to = item.dataDecoded.parameters[0].value;
                    paymentObj.txType = item?.txType;
                    return;
                    // amountDetails.from = item.transfers[0].from;
                    // amountDetails.tokenInfo = { ...item.transfers[0].tokenInfo };
                    // amountDetails.amount = ethers.utils.formatUnits(
                    //   BigNumber.from(item.transfers[0].value),
                    //   item.transfers[0].tokenInfo.decimals
                    // );
                    // paymentObj.amountDetails = amountDetails;
                } else {
                    // console.log('payment decoded', item?.transfers?.[0]?.type);
                    // console.log('payment decoded', item);
                    if (item?.dataDecoded?.method === 'addOwnerWithThreshold')
                        console.log('payment addOwnerWithThreshold');
                    if (item?.dataDecoded?.method === 'removeOwner')
                        console.log('payment removeOwner');
                    if (item?.dataDecoded?.method === 'swapOwner') console.log('payment swapOwner');
                    if (item?.dataDecoded?.method === 'changeThreshold')
                        console.log('payment changeThreshold');
                    if (item?.dataDecoded?.method === 'multicall') console.log('payment multicall');
                    return;
                }
            } else if (item.txType === 'ETHEREUM_TRANSACTION') {
                if (item.transfers[0].type === 'ERC20_TRANSFER') {
                    amountDetails.to = item.transfers[0].to;
                    amountDetails.from = item.transfers[0].from;
                    paymentObj.txType = item?.txType;
                    amountDetails.tokenInfo = { ...item.transfers[0].tokenInfo };
                    amountDetails.amount = ethers.utils.formatUnits(
                        BigNumber.from(item.transfers[0].value),
                        item.transfers[0].tokenInfo.decimals
                    );
                    paymentObj.amountDetails = amountDetails;
                } else {
                    console.log('payment decoded', item);
                }
                console.log('payment decoded', item);
            } else {
                // console.log('payment decoded', item);
            }

            paymentObj.extras = item;
            paymentData.push(paymentObj);
        });

        pendingTransactions.results.map((item: any) => {
            const amountDetails = {
                amount: '',
                to: item?.dataDecoded?.parameters?.[0]?.value,
                from: safeAddress,
                transactionHash: '',
                tokenInfo: {
                    address: '',
                    decimals: 0,
                    logoUri: '',
                    name: '',
                    symbol: '',
                    type: '',
                },
            };
            const paymentObj = {
                executor: '',
                executionDate: '',
                confirmations: item.confirmations.map((o: any) => o.owner),
                safeTxHash: item.safeTxHash,
                transactionHash: '',
                confirmationsRequired: '',
                submissionDate: item.submissionDate,
                isSuccessful: false,
                txType: '',
                isExecuted: false,
                amountDetails: amountDetails,
                status: 'pending',
                paymentType: paymentType,
                chainId: chainId,
                safeAddress: safeAddress,
                paymentId: '',
                received: false,
                extras: item,
            };
            if (item.dataDecoded) {
                if (coins[item.to]) {
                    console.log('payment decoded here', coins[item.to]);
                    amountDetails.tokenInfo = coins[item.to];
                    amountDetails.amount = ethers.utils.formatUnits(
                        BigNumber.from(item?.dataDecoded?.parameters?.[1]?.value),
                        amountDetails.tokenInfo?.decimals
                    );
                } else {
                    const fn = async () => {
                        const coin = await alchemyObj.core.getTokenMetadata(item.to);
                        const coinDetails = {
                            logoUri: coin.logo || '',
                            name: coin.name || '',
                            symbol: coin.symbol || '',
                            decimals: coin.decimals || 0,
                            address: item.to || '',
                            type: '',
                        };
                        coins[item.to] = coinDetails;
                        amountDetails.tokenInfo = coinDetails;

                        amountDetails.amount = ethers.utils.formatUnits(
                            BigNumber.from(item?.dataDecoded?.parameters?.[1]?.value),
                            coinDetails?.decimals
                        );
                    };
                    fn();
                }
            } else {
                amountDetails.to = item.to;
                amountDetails.tokenInfo.symbol = 'ETH';
                amountDetails.tokenInfo.decimals = 18;
                amountDetails.tokenInfo.name = 'Ethereum';
                amountDetails.amount = ethers.utils.formatUnits(BigNumber.from(item.value), 18);
            }
            paymentData.push(paymentObj);
        });

        return paymentData;
    };

    const getTransactions = async () => {
        const defaultProviderData: any = await getDefaultProvider(daoid!, true).unwrap();
        if (defaultProviderData.data) {
            const gnosis = new GnosisFetch(
                defaultProviderData.data.address,
                defaultProviderData.data.chain_id
            );
            const gnosisTransactions = await gnosis.getRecentTransactions();

            const pendingTransactions = await gnosis.getPendingTransactions();

            const paymentData = transactionData(
                gnosisTransactions,
                pendingTransactions,
                'gnosis',
                defaultProviderData.data.chain_id,
                defaultProviderData.data.address
            );
            return paymentData;
        } else if (providers.length) {
            const gnosis = new GnosisFetch(
                providers?.[0].data.address,
                providers?.[0].data.chain_id
            );
            const gnosisTransactions = await gnosis.getRecentTransactions();

            const pendingTransactions = await gnosis.getPendingTransactions();

            const paymentData = transactionData(
                gnosisTransactions,
                pendingTransactions,
                'gnosis',
                providers[0].data.chain_id,
                providers[0].data.address
            );
            return paymentData;
        } else {
            console.log('no provider set');
        }
    };

    const updateStatus = (txHash: string, status: string) => {
        const data: any = paymentsRes;
        data.map((item: any) => {
            if (item.transactionHash === txHash) {
                item.status = status;
            }
        });
        setPaymentsRes(data);
    };
    // Check the package here
    interface MetaTransactionData {
        to: string;
        value: string;
        data: string;
    }
    const batchTx = async () => {
        const txData: MetaTransactionData[] = [{ to: '', value: '', data: '' }];
        selectedTxn.map((tx: any) => {
            const obj: MetaTransactionData = {
                to: tx.receiver_address,
                value: ethers.utils.parseUnits(tx.payout_amount.toString(), 'ether').toString(),
                data: '0x',
            };
            txData.push(obj);
        });
        txData.reverse();
        txData.pop();
        console.log('txData: ', txData);
        const defaultProviderData: any = await getDefaultProvider(daoid!, true).unwrap();
        // console.log(defaultProviderData);
        const sdk = new Gnosis(providerEth!, defaultProviderData.data.chain_id);
        // const transaction_hash = sdk.createBatchTx(
        //     txData,
        //     defaultProviderData.data.address,
        //     account!
        // );
        // console.log(transaction_hash);
    };

    useEffect(() => {
        const fn = async () => {
            const transactionData = await getTransactions();
            setPaymentsRes(transactionData || []);
        };
        fn();
    }, [providers]);

    useEffect(() => {
        const payments = paymentsRes?.filter((item) => item.status === paymentTab);
        setPayments(payments || []);
    }, [paymentsData, isSuccess, daoid, activeDao, temp, paymentsRes, paymentTab]);

    useEffect(() => {
        const fn = async () => {
            await refetchAwaitingPayments();
            setAwaitingPayments(awaitingPaymentsData?.data || []);
        };
        fn();
    }, [isAwaitingSuccess]);

    console.log(payments);
    console.log('awaitingPayments', awaitingPayments);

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
                    <Button disabled={selectedTxn.length === 0} color="green" onClick={batchTx}>
                        <span>Add to Batch</span>
                    </Button>
                </header>

                {isSuccess &&
                    (Tabs['Queued Payments'] === paymentTab ||
                        Tabs['Transaction History'] === paymentTab) && (
                        <>
                            {payments.length === 0 && !isLoadingData && (
                                <div className="payments-empty">
                                    <img
                                        src="/img/wallet.svg"
                                        alt="wallet"
                                        className="payments-empty__img"
                                    />

                                    <p className="payments-empty__text">
                                        Connect a wallet to track your transactions.
                                    </p>

                                    <Button
                                        className="payments-empty__connectBtn"
                                        color="orange-outlined"
                                    >
                                        <span>Connect Wallet</span>
                                    </Button>
                                </div>
                            )}
                            {isLoadingData && (
                                <ul className="payments-loading">
                                    {[1, 2, 3, 4, 5].map((index) => (
                                        <li className="payments-loading__item" key={index}>
                                            <PaymentsItemSkeleton />
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {payments.length > 0 && (
                                <PaymentsTable
                                    className="payments-history__table"
                                    data={payments}
                                    updateStatus={updateStatus}
                                    upcoming={Tabs['Queued Payments'] === paymentTab}
                                    awaiting={Tabs['Pending Payments'] === paymentTab}
                                    setTemp={setTemp}
                                    temp={temp}
                                />
                            )}
                        </>
                    )}

                {isAwaitingSuccess && Tabs['Pending Payments'] === paymentTab && (
                    <>
                        {awaitingPayments.length === 0 && !isPaymentLoadingData && (
                            <div className="payments-empty">
                                <img
                                    src="/img/wallet.svg"
                                    alt="wallet"
                                    className="payments-empty__img"
                                />

                                <p className="payments-empty__text">No payments to initiate.</p>

                                {/* <Button
                                    className="payments-empty__connectBtn"
                                    color="orange-outlined"
                                >
                                    <span>Connect Wallet</span>
                                </Button> */}
                            </div>
                        )}
                        {isPaymentLoadingData && (
                            <ul className="payments-loading">
                                {[1, 2, 3, 4, 5].map((index) => (
                                    <li className="payments-loading__item" key={index}>
                                        <PaymentsItemSkeleton />
                                    </li>
                                ))}
                            </ul>
                        )}
                        {awaitingPayments.length > 0 && (
                            <PaymentsTable
                                className="payments-history__table"
                                awaitingData={awaitingPayments}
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
