import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { updateActivity } from '../../../utils/activity/updateActivity';
import { getMemberId } from '../../../utils/utils';
import { goToURL } from './utils/constants';
import { NotificationsEnums, PaymentEnums } from '@samudai_xyz/gateway-consumer-types';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types/';
import { Gnosis, GnosisFetch, GnosisTypes } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { selectProvider } from 'store/features/common/slice';
import { daoPaymentObject } from 'store/services/payments/model';
import { useUpdatePaymentStatusMutation } from 'store/services/payments/payments';
import { useTypedSelector } from 'hooks/useStore';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import LinkIcon from 'ui/SVG/LinkIcon';
import VerifyIcon from 'ui/SVG/VerifyIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import sendNotification from 'utils/notification/sendNotification';
import { toast } from 'utils/toast';
import { IPayment } from 'utils/types/Payments';

interface ownProps {
    upcoming?: boolean;
    awaiting?: boolean;
    setTemp?: Dispatch<SetStateAction<boolean>>;
    temp?: boolean;
    updateStat: (txHash: string, status: string) => void;
    data: any;
    awaitingData?: any;
    payIds: any;
}

const PaymentsTableItem: React.FC<ownProps> = ({
    data,
    upcoming,
    awaiting = false,
    awaitingData,
    updateStat,
    payIds,
}) => {
    const objDate = data.executionDate ? dayjs(data.executionDate) : dayjs(data.submissionDate);
    const [sdkVal, setSdkVal] = useState<Gnosis | null>(null);
    const [approvers, setApprovers] = useState<number>(0);
    const [confirmationReq, setConfirmationReq] = useState<number>(0);
    const providerEth = useTypedSelector(selectProvider);
    const [pay, setPay] = useState<'confirm' | 'pay' | 'pending' | 'nope' | ''>('');
    const [updatePaymentStatus] = useUpdatePaymentStatusMutation();
    const [amount, setAmount] = useState<string>('');
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
    const [isOwnerVar, setIsOwnerVar] = useState<boolean>(false);
    const [isExecutable, setIsExecutable] = useState<boolean>(false);
    const [transactionHash, setTransactionHash] = useState<string>('');
    const [safeOwners, setSafeOwners] = useState<string[]>([]);
    // const [payIds, setPayIds] = useState<any>({});
    const { daoid } = useParams();
    // console.log(currency);

    const updateStatus = async (status: string) => {
        const safeTxHash: string = data?.safeTxHash;
        const pId: string = payIds[safeTxHash] || '';
        await updatePaymentStatus({
            paymentId: pId || '',
            status:
                status === 'pending'
                    ? PaymentEnums.PaymentStatus.PENDING
                    : PaymentEnums.PaymentStatus.PAID,
            completedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    };

    const handlePayOnClick = async () => {
        if (pay === 'confirm') {
            try {
                const res = await sdkVal?.confirmTransaction(
                    data?.safeTxHash,
                    data?.amountDetails?.from
                );
                console.log(res);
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
                await sdkVal?.executeTransaction(data?.safeTxHash, data?.amountDetails?.from);
                toast('Success', 5000, 'Payment Successful', '')();

                sendNotification({
                    to: [daoid!],
                    for: NotificationsEnums.NotificationFor.ADMIN,
                    from: getMemberId(),
                    origin: '/payments/complete',
                    by: NotificationsEnums.NotificationCreatedby.MEMBER,
                    metadata: {
                        id: payIds[data?.safeTxHash] || '',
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
                        id: payIds[data?.safeTxHash] || '',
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
                //   payment_id: payIds[data?.safeTxHash] || '',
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

    useEffect(() => {
        // setAmount(!!value && value?.reduce((acc, curr) => acc + Number(curr.amount), 0));
        setAmount(data.amountDetails.amount);
        if (data.paymentType === 'gnosis' && data.status === 'pending') {
            const sdk = new Gnosis(providerEth!, data.chainId);
            setSdkVal(sdk);
            sdk?.isTransactionExecutable(data.safeTxHash, data.safeAddress)
                .then((res) => {
                    const { isConfirmation, isOwner, isExecutable } =
                        res as GnosisTypes.SafeExecutionStatus;
                    console.log(res);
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
                .catch((err) => {
                    console.error(err);
                    //error toast
                    // toast('Failure', 5000, 'Something went wrong', 'error')();
                });
            sdk?.getTransactionDetails(data.safeTxHash)
                .then((res) => {
                    const val = res as GnosisTypes.TransactionDetails;
                    const {
                        safeMultisigTransactionResponse: { confirmations },
                    } = res as GnosisTypes.TransactionDetails;
                    setApprovers((confirmations || [])?.length || 0);
                    setConfirmationReq(val?.confirmation);

                    setTransactionHash(val?.safeMultisigTransactionResponse?.transactionHash);
                })
                .catch((err) => {
                    console.error(err);
                    // toast('Failure', 5000, 'Something went wrong', 'error')();
                });
            sdk?.getSafeOwners(data.safeAddress).then((res) => {
                setSafeOwners(res as string[]);
            });
        }
    }, [data, providerEth]);

    useEffect(() => {
      const fn = async () => {
        
      };
      awaiting && fn();
    }, [awaitingData])

    return (
        <li className="payments-table__row">
            <div className="payments-table__row-content">
                <div className="payments-table__col payments-table__col_type">
                    <div className="payments-table__type">
                        <div className="payments-table__type-icon">
                            <img src={'/img/providers/gnosis.svg'} alt="icon" />
                        </div>
                        <p className="payments-table__type-name">{data.paymentType || ''}</p>
                    </div>
                </div>
                <div className="payments-table__col payments-table__col_date">
                    <p className="payments-table__date">
                        <span className="payments-table__date-date">
                            {objDate.format('MMM D, YYYY') || ''}
                        </span>
                        <span className="payments-table__date-time">
                            {objDate.format('HH:mm A') || ''}
                        </span>
                    </p>
                </div>
                <div className="payments-table__col payments-table__col_amount">
                    <span>{Number(amount).toFixed(2) || ''}</span>
                </div>
                <div className="payments-table__col payments-table__col_currency">
                    {/* <span>{`${data?.t} ` || 'ETH '}</span> */}
                    <span>{`${data?.amountDetails?.tokenInfo?.symbol} ` || 'ETH '}</span>
                    {/* {value.length > 1 && <span>+{value.length - 1}</span>} */}
                </div>
                <div className="payments-table__col payments-table__col_request">
                    <div className="payments-table__user">
                        <span className="payments-table__user-name">
                            {data?.amountDetails?.to?.slice(0, 7) || ''}
                        </span>
                        <span className="payments-table__user-id">
                            @{data?.amountDetails?.to?.slice(0, 7) || ''}
                        </span>
                    </div>
                </div>
                <div className="payments-table__col payments-table__col_approved">
                    <p className="payments-table__approve">
                        <strong>
                            {data.received ? '' : approvers || data?.confirmations?.length}{' '}
                        </strong>
                        {data.received ? '' : 'of '}
                        {data.received ? '' : confirmationReq || data?.confirmationsRequired}
                        {data.received ? '' : <VerifyIcon />}
                    </p>
                </div>
                <div className="payments-table__col payments-table__col_status">
                    <div className={clsx('payments-table__status', `--${data.status}`)}>
                        <span
                            className="payments-table__status-label"
                            style={{ cursor: pay === 'pay' || 'confirm' ? 'pointer' : '' }}
                            onClick={data.status === 'pending' ? handlePayOnClick : () => {}}
                        >
                            {data.status === 'paid' ? (
                                data.received ? (
                                    <span style={{ color: '#b2ffc3' }}>Received</span>
                                ) : (
                                    <span style={{ color: '#b2ffc3' }}>Paid</span>
                                )
                            ) : pay === 'pay' ? (
                                ' Execute'
                            ) : pay === 'confirm' ? (
                                'Confirm'
                            ) : (
                                'Pending'
                            )}
                            {/* {upcoming && data.paymentType !== 'parcel' && pay}
              {!upcoming && data.paymentType && 'paid'}
              {upcoming && data.paymentType === 'parcel' && 'pending'}
              {upcoming && pay} */}
                        </span>
                    </div>
                </div>
                {data.paymentType !== 'parcel' && (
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
                )}
            </div>
        </li>
    );
};

export default PaymentsTableItem;
