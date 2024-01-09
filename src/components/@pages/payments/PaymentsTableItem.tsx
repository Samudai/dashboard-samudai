import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMemberId, getMemberIdfromAddress } from '../../../utils/utils';
import { Auth, NotificationsEnums, PaymentEnums } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisTypes } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { selectAccount, selectProvider } from 'store/features/common/slice';
import { useCompleteJobPayoutMutation } from 'store/services/jobs/totalJobs';
import {
    useAddPaymentsMutation,
    useUpdatePaymentStatusMutation,
} from 'store/services/payments/payments';
import { useCompleteProjectPayoutMutation } from 'store/services/projects/totalProjects';
import { useTypedSelector } from 'hooks/useStore';
import sendNotification from 'utils/notification/sendNotification';
import { parcelSign } from 'utils/parcelUtils';
import { toast } from 'utils/toast';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import { TickIcon } from '../forum/ui/icons/tick-icon';
import { goToURL } from './utils/constants';
import { LinkIcon } from '../new-jobs/ui/icons';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import QueuedTransaction from './popups/QueuedTransaction';

interface ownProps {
    id?: number;
    upcoming?: boolean;
    awaiting?: boolean;
    setTemp?: Dispatch<SetStateAction<boolean>>;
    temp?: boolean;
    updateStat: (txHash: string, status: string) => void;
    data: any;
    awaitingData?: any;
    payIds: any;
    check?: boolean;
    setCheck?: () => void;
}

const PaymentsTableItem: React.FC<ownProps> = ({
    id,
    data,
    upcoming,
    awaiting = false,
    awaitingData,
    updateStat,
    payIds,
    check,
    setCheck,
}) => {
    const objDate = data.executionDate ? dayjs(data.executionDate) : dayjs(data.submissionDate);
    const awaitPaymentDate = awaitingData?.created_at
        ? dayjs(awaitingData.created_at)
        : dayjs(Date().toString());
    const [sdkVal, setSdkVal] = useState<Gnosis | null>(null);
    const [approvers, setApprovers] = useState<number>(0);
    const [confirmationReq, setConfirmationReq] = useState<number>(0);
    const providerEth = useTypedSelector(selectProvider);
    const [pay, setPay] = useState<'confirm' | 'pay' | 'pending' | 'nope' | ''>('');
    const [updatePaymentStatus] = useUpdatePaymentStatusMutation();
    const [amount, setAmount] = useState<string>('');
    const member_id = getMemberId();
    const account = useTypedSelector(selectAccount);
    const [awaitAmount, setAwaitAmount] = useState<string>('');
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
    const [isOwnerVar, setIsOwnerVar] = useState<boolean>(false);
    const [isExecutable, setIsExecutable] = useState<boolean>(false);
    const [transactionHash, setTransactionHash] = useState<string>('');
    const [safeOwners, setSafeOwners] = useState<string[]>([]);
    const [awaitSafeOwners, setAwaitSafeOwners] = useState<string[]>([]);
    const [addPaymentTrigger, { isLoading }] = useAddPaymentsMutation();
    const [completeProjectPayout] = useCompleteProjectPayoutMutation();
    const [completeJobPayout] = useCompleteJobPayoutMutation();

    const queuedTransactionPopup = usePopup<{ type?: 'Batch' | 'Normal' }>();

    // const [payIds, setPayIds] = useState<any>({});
    const { daoid } = useParams();
    // console.log(currency);

    const updateStatus = async (status: string) => {
        const safeTxHash: string = data?.safeTxHash;
        const payment = payIds[safeTxHash];
        const pId: string = payIds[safeTxHash].payment_id || '';
        await updatePaymentStatus({
            paymentId: pId || '',
            status:
                status === 'pending'
                    ? PaymentEnums.PaymentStatus.PENDING
                    : PaymentEnums.PaymentStatus.PAID,
            completedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });

        if (payment.type === 'Job') {
            await completeJobPayout(payment.payout_id);
        } else {
            await completeProjectPayout(payment.payout_id);
        }
    };

    const handlePayOnClick = async () => {
        if (pay === 'confirm') {
            try {
                const res = await sdkVal?.confirmTransaction(
                    data?.safeTxHash,
                    data?.amountDetails?.from
                );
                toast('Success', 5000, 'Payment Successful', '')();
                updateStat(data.safeTxHash, 'paid');
            } catch (e) {
                console.error(e);
                toast('Failure', 5000, 'Payment Failed', '')();
            }
            try {
                updateStatus('pending');
            } catch (e) {
                console.error(e);
            }
            // setTemp(!temp);
        } else if (pay === 'pay') {
            try {
                console.log('Here is the data', data, payIds[data?.safeTxHash]);

                await sdkVal?.executeTransaction(data?.safeTxHash, data?.amountDetails?.from);
                toast('Success', 5000, 'Payment Successful', '')();

                sendNotification({
                    to: [daoid!],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: getMemberId(),
                    origin: '/payments/complete',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: payIds[data?.safeTxHash].payment_id || '',
                        redirect_link: `/${daoid!}/payments`,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .PAYMENT_COMPLETED_NOTIFICATION,
                });

                sendNotification({
                    to: [data?.amountDetails?.to],
                    for: NotificationsEnums.NotificationFor.MEMBER,
                    from: getMemberId(),
                    origin: '/payments/complete',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: payIds[data?.safeTxHash].payment_id || '',
                        redirect_link: `/${daoid!}/payments`,
                    },
                    type: NotificationsEnums.SocketEventsToServicePayment
                        .CONTRIBUTOR_PAYMENT_RECEIVED,
                });
                // updateActivity({
                //   dao_id: daoid!,
                //   member_id: getMemberId(),
                //   project_id: '',
                //   task_id: '',
                //   discussion_id: '',
                //   job_id: '',
                //   payment_id: payIds[data?.safeTxHash].payment_id || '',
                //   bounty_id: '',
                //   action_type: ActivityEnums.ActionType.,
                //   visibility: ActivityEnums.Visibility.PUBLIC,
                //   member: {
                //     username: store.getState().commonReducer?.member?.data.username || '',
                //     profile_picture:
                //       store.getState().commonReducer?.member?.data.profile_picture || '',
                //   },
                //   dao: {
                //     dao_name: store.getState().commonReducer?.activeDaoName || '',
                //     profile_picture: store.getState().commonReducer?.profilePicture || '',
                //   },
                //   project: {
                //     project_name: '',
                //   },
                //   task: {
                //     task_name: name,
                //   },
                //   action: {
                //     message: '',
                //   },
                //   metadata: {
                //     id: res?.data!.task_id!,
                //     title: name,
                //   },
                // });
                // setTemp(!temp);
            } catch (err) {
                console.error('payment failed', err);
                toast('Failure', 5000, 'Payment Failed', '')();
            }
            try {
                updateStatus('paid');
            } catch (e) {
                console.error(e);
            }
        }
    };

    const handleInitiate = async () => {
        if (awaitingData?.provider?.provider_type === 'gnosis') {
            if (providerEth) {
                const connectedWallet = await providerEth.getSigner().getAddress();
                if (!awaitSafeOwners.includes(connectedWallet)) {
                    toast(
                        'Failure',
                        5000,
                        'Unable to create transaction',
                        'You are not an owner of this safe'
                    )();
                    return;
                }
            }
        }
        try {
            const chainId: number = await providerEth!
                .getNetwork()
                .then((network: any) => network.chainId);
            let transaction_hash: GnosisTypes.SafeTransactionResponse | GnosisTypes.ErrorResponse =
                {} as GnosisTypes.SafeTransactionResponse;
            let proposalId = '';
            const hash = '';

            if (awaitingData?.provider?.provider_type === 'gnosis') {
                if (chainId === awaitingData.provider.chain_id) {
                    const sdkVale = new Gnosis(providerEth!, chainId);
                    console.log('here!!', awaitingData);
                    transaction_hash = (await (sdkVale as Gnosis).createSingleGnosisTx(
                        awaitingData?.receiver_address,
                        awaitingData?.payout_amount.toString(),
                        awaitingData?.provider?.address,
                        account!,
                        awaitingData?.payout_currency.token_address
                    )) as GnosisTypes.SafeTransactionResponse;
                } else if (awaitingData?.provider?.chain_id) {
                    // await window.ethereum!.request({
                    //     method: 'wallet_switchEthereumChain',
                    //     params: [
                    //         { chainId: ethers.utils.hexValue(awaitingData.provider.chain_id) },
                    //     ],
                    // });
                    return;
                }
            } else if (awaitingData?.provider?.provider_type === 'parcel') {
                if (chainId !== awaitingData.provider.chain_id) {
                    // await window.ethereum!.request({
                    //     method: 'wallet_switchEthereumChain',
                    //     params: [
                    //         { chainId: ethers.utils.hexValue(awaitingData.provider.chain_id!) },
                    //     ],
                    // });
                    return;
                } else {
                    const auth: Auth = await parcelSign(providerEth!);
                    const headers = {
                        authorization: 'Bearer ' + localStorage.getItem('jwt'),
                        daoId: daoid!,
                    };

                    const res = await axios.post(
                        `${process.env.REACT_APP_GATEWAY}api/parcel/create`,
                        {
                            auth,
                            chainId: awaitingData.provider.chain_id,
                            safeAddress: awaitingData.provider.name,
                            txData: {
                                proposalName: 'samudaiTransaction',
                                description: 'Transaction from samudai',
                                disbursement: [
                                    {
                                        token_address: awaitingData?.token_address,
                                        amount: awaitingData?.payout_amount,
                                        address: awaitingData?.receiver_address,
                                        tag_name: 'payout',
                                        category: 'Bounty',
                                        comment: 'Bounty from Samudai',
                                        amount_type: 'TOKEN',
                                        referenceLink: '',
                                    },
                                ],
                            },
                        },
                        { headers }
                    );
                    proposalId = res.data.data.result.proposalId;
                }
            } else {
                // if (chainId === safeWalletData.chain_id) {
                //   hash = await tokenTransaction(
                //     providerEth!,
                //     bounty,
                //     address,
                //     currency.token_address
                //   );
                // }
            }
            const date = new Date().toISOString();

            const payload = {
                payment: {
                    sender: awaitingData?.provider?.address,
                    sender_safe_owner: safeOwners,
                    receiver: awaitingData?.receiver_address, //TODO fetch UUID of receive from backend
                    value: {
                        currency: awaitingData?.payout_currency,
                        amount: awaitingData?.payout_amount.toString(),
                        contract_address: awaitingData?.token_address || '',
                    },
                    dao_id: daoid!,
                    safe_transaction_hash:
                        awaitingData?.provider?.provider_type === 'gnosis'
                            ? transaction_hash.safeTxHash
                            : awaitingData?.provider?.provider_type === 'parcel'
                            ? proposalId
                            : hash,
                    payment_type: awaitingData?.provider?.provider_type,
                    initiated_at: date,
                    created_by: member_id,
                    status: awaitingData?.provider?.provider_type === 'wallet' ? 'paid' : 'pending',
                    chain_id: awaitingData?.provider?.chain_id,
                    payout_id: awaitingData?.payout_id,
                    link_type: awaitingData?.link_type,
                    job_id: awaitingData?.link_type === 'task' ? awaitingData?.job_id : '',
                    bounty_id: awaitingData?.link_type === 'bounty' ? awaitingData?.bounty_id : '',
                    type: awaitingData?.type,
                },
            };

            addPaymentTrigger(payload)
                .unwrap()
                .then(async (res) => {
                    const receiver = await getMemberIdfromAddress(res.data!.data.receiver);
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

                    toast('Success', 3000, 'Payment initiated successfully', '')();
                });
        } catch (err) {
            //toast
            console.log(err);

            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    useEffect(() => {
        // setAmount(!!value && value?.reduce((acc, curr) => acc + Number(curr.amount), 0));
        if (data.paymentType === 'gnosis' && data.status === 'pending') {
            setAmount(data.amountDetails.amount);
            const sdk = new Gnosis(providerEth!, data.chainId);
            setSdkVal(sdk);
            sdk
                ?.isTransactionExecutable(data.safeTxHash, data.safeAddress)
                .then((res: any) => {
                    const { isConfirmation, isOwner, isExecutable } =
                        res as GnosisTypes.SafeExecutionStatus;
                    setIsConfirmed(isConfirmation || false);
                    setIsOwnerVar(isOwner || false);
                    setIsExecutable(isExecutable || false);
                    if (isOwner && isExecutable) {
                        setPay('pay');
                    } else if (!isConfirmation && isOwner) {
                        setPay('confirm');
                    } else if (!isOwner) {
                        setPay('pending');
                    } else {
                        setPay('nope');
                    }
                })
                .catch((err: any) => {
                    console.error(err);
                    //error toast
                    // toast('Failure', 5000, 'Something went wrong', 'error')();
                });
            sdk
                ?.getTransactionDetails(data.safeTxHash)
                .then((res: any) => {
                    const val = res as GnosisTypes.TransactionDetails;
                    const {
                        safeMultisigTransactionResponse: { confirmations },
                    } = res as GnosisTypes.TransactionDetails;
                    setApprovers((confirmations || [])?.length || 0);
                    setConfirmationReq(val?.confirmation);

                    setTransactionHash(val?.safeMultisigTransactionResponse?.transactionHash);
                })
                .catch((err: any) => {
                    console.error(err);
                    // toast('Failure', 5000, 'Something went wrong', 'error')();
                });
            sdk?.getSafeOwners(data.safeAddress).then((res: any) => {
                setSafeOwners(res as string[]);
            });
        }
    }, [data, providerEth]);

    useEffect(() => {
        setAwaitAmount(awaitingData?.payout_amount);
        if (awaiting && awaitingData?.provider?.provider_type === 'gnosis') {
            const sdk = new Gnosis(providerEth!, awaitingData?.provider?.chain_id);
            setSdkVal(sdk);
            sdk?.getSafeOwners(awaitingData.provider.address).then((res: any) => {
                setAwaitSafeOwners(res as string[]);
            });
        }
    }, [awaitingData, providerEth]);

    console.log(data);

    return (
        <>
            <li
                className="payments-table__row"
                onClick={() => upcoming && queuedTransactionPopup.open({ type: 'Batch' })}
            >
                <div className="payments-table__row-content">
                    {/* Check */}
                    <div className="payments-table__col payments-table__col_check">
                        {awaiting && <Checkbox active={!!check} onClick={setCheck} />}
                        {upcoming &&
                            (id === 0 ? (
                                <span className="payments-table__check payments-table__check_active">
                                    In Queue
                                </span>
                            ) : (
                                <span className="payments-table__check">Queued</span>
                            ))}
                    </div>
                    {/* Type */}
                    <div className="payments-table__col payments-table__col_type">
                        <div className="payments-table__type">
                            <div className="payments-table__type-icon">
                                <img src={'/img/providers/gnosis.svg'} alt="icon" />
                            </div>
                            <div className="payments-table__type-details">
                                <p className="payments-table__type-name">
                                    {awaiting && awaitingData ? (
                                        <strong>{awaitingData?.type}</strong>
                                    ) : (
                                        data.paymentType
                                    )}
                                    {data?.extras?.dataDecoded?.method === 'multiSend' &&
                                        ' [Batch]'}
                                </p>
                                {data?.extras?.dataDecoded?.method === 'multiSend' && (
                                    <span className="payments-table__type-name payments-table__check">
                                        {
                                            data.extras.dataDecoded?.parameters[0]?.valueDecoded
                                                ?.length
                                        }{' '}
                                        Transactions
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Date */}
                    <div className="payments-table__col payments-table__col_date">
                        <p className="payments-table__date">
                            <span className="payments-table__date-date">
                                {awaiting
                                    ? awaitPaymentDate.format('MMM D, YYYY') || ''
                                    : objDate.format('MMM D, YYYY') || ''}
                            </span>
                            <span className="payments-table__date-time">
                                {awaiting
                                    ? awaitPaymentDate.format('HH:mm A') || ''
                                    : objDate.format('HH:mm A') || ''}
                            </span>
                        </p>
                    </div>
                    {/* Amount */}
                    <div className="payments-table__col payments-table__col_amount">
                        <span>
                            {awaiting
                                ? Number(awaitAmount).toFixed(2)
                                : Number(amount).toFixed(2) || ''}
                        </span>
                    </div>
                    {/* Currency */}
                    <div className="payments-table__col payments-table__col_currency">
                        {/* <span>{`${data?.t} ` || 'ETH '}</span> */}
                        <span>
                            {`${
                                awaiting
                                    ? awaitingData?.payout_currency.name
                                    : data?.amountDetails?.tokenInfo?.symbol
                            } ` || 'ETH '}
                        </span>
                        {/* {value.length > 1 && <span>+{value.length - 1}</span>} */}
                    </div>
                    {/* Initiated By */}
                    <div className="payments-table__col payments-table__col_request"></div>
                    <div className="payments-table__col payments-table__col_approved">
                        <div className="payments-table__user">
                            <span className="payments-table__user-name">
                                {awaiting
                                    ? awaitingData?.receiver_address.slice(0, 7)
                                    : data?.amountDetails?.to?.slice(0, 7) || ''}
                            </span>
                            <span className="payments-table__user-id">
                                @
                                {awaiting
                                    ? awaitingData?.receiver_address.slice(0, 7)
                                    : data?.amountDetails?.to?.slice(0, 7) || ''}
                            </span>
                        </div>
                    </div>
                    {/* Linked to */}
                    <div className="payments-table__col payments-table__col_status">
                        <div className={clsx('payments-table__status', `--${data.status}`)}>
                            {awaiting && awaitingData ? (
                                <div
                                    className="payments-table__status-pending"
                                    onClick={handleInitiate}
                                >
                                    <TickIcon />
                                    <span style={{ color: '#b2ffc3' }}>Sign</span>
                                </div>
                            ) : (
                                <>
                                    {data.status === 'paid' ? (
                                        <div
                                            onClick={() => {
                                                window.open(
                                                    goToURL(data.chainId, data.transactionHash),
                                                    '_blank'
                                                );
                                            }}
                                            className="payments-table__status-complete"
                                        >
                                            Completed
                                            <LinkIcon />
                                        </div>
                                    ) : pay === 'pay' ? (
                                        <div
                                            onClick={() => {}}
                                            className="payments-table__status-queue"
                                            style={{ background: '#B2FFC3' }}
                                        >
                                            Approve Now
                                        </div>
                                    ) : (
                                        <div
                                            onClick={() => {}}
                                            className="payments-table__status-queue"
                                            style={{ background: '#FDC087' }}
                                        >
                                            Nudge
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                    {/* {data.paymentType !== 'parcel' && (
                    <div
                        className="payments-table__col payments-table__col_link"
                        onClick={() => {
                            window.open(goToURL(data.chainId, data.transactionHash), '_blank');
                        }}
                    >
                        <button className="claimBtn" data-analytics-click="link_button">
                            <LinkIcon />
                        </button>
                    </div>
                )} */}
                </div>
            </li>
            {upcoming && (
                <PopupBox
                    active={queuedTransactionPopup.active}
                    onClose={queuedTransactionPopup.close}
                >
                    <QueuedTransaction
                        type={queuedTransactionPopup.payload?.type}
                        onClose={queuedTransactionPopup.close}
                        data={data}
                    />
                </PopupBox>
            )}
        </>
    );
};

export default PaymentsTableItem;
