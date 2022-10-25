import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { goToURL } from './utils/constants';
import { PaymentEnums } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis, GnosisFetch, GnosisTypes } from '@samudai_xyz/web3-sdk';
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
import { toast } from 'utils/toast';
import { IPayment } from 'utils/types/Payments';

interface ownProps {
  upcoming: boolean;
  setTemp: Dispatch<SetStateAction<boolean>>;
  temp: boolean;
}

const PaymentsTableItem: React.FC<daoPaymentObject & ownProps> = ({
  upcoming,
  setTemp,
  temp,
  id,
  payment_id,
  sender,
  receiver,
  dao,
  currency,
  task_id,
  transaction_hash,
  initiated_at,
  completed_at,
  created_at,
  updated_at,
  payment_type,
  created_by,
  status,
  value,
  chain_id,
}) => {
  const objDate = dayjs(created_at);
  const [sdkVale, setSdkVale] = useState<Gnosis | null>(null);
  const [approvers, setApprovers] = useState<number>(0);
  const [confirmationReq, setConfirmationReq] = useState<number>(0);
  const providerEth = useTypedSelector(selectProvider);
  const [pay, setPay] = useState<'confirm' | 'pay' | 'pending' | ''>('');
  const [updatePaymentStatus] = useUpdatePaymentStatusMutation();
  const [amount, setAmount] = useState<string>('');
  const [transactionHash, setTransactionHash] = useState<string>('');

  console.log(currency);

  const handlePayOnClick = async () => {
    if (pay === 'confirm') {
      const res = await sdkVale?.confirmTransaction(transaction_hash, sender);
      await updatePaymentStatus({
        paymentId: payment_id,
        status: PaymentEnums.PaymentStatus.PENDING,
        completedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      toast('Success', 5000, 'Payment Successfull', '')();
      setTemp(!temp);
      console.log(res);
    } else if (pay === 'pay') {
      try {
        await sdkVale?.executeTransaction(transaction_hash, sender);
        await updatePaymentStatus({
          paymentId: payment_id,
          status: PaymentEnums.PaymentStatus.PAID,
          completedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        toast('Success', 5000, 'Payment Successfull', '')();
        setTemp(!temp);
      } catch (err) {
        toast('Failure', 5000, 'Payment Failed', '')();
      }
    }
  };

  useEffect(() => {
    // setAmount(!!value && value?.reduce((acc, curr) => acc + Number(curr.amount), 0));
    setAmount(value.amount);
    if (payment_type === 'gnosis') {
      const sdk = new Gnosis(providerEth!, chain_id);
      setSdkVale(sdk);
      sdk
        ?.isTransactionExecutable(transaction_hash, sender)
        .then((res) => {
          const { isConfirmation, isOwner, isExecutable } =
            res as GnosisTypes.SafeExecutionStatus;
          console.log(res);
          if (!isConfirmation && isOwner && !isExecutable) {
            setPay('pending');
          } else if (isConfirmation && isOwner && !isExecutable) {
            setPay('confirm');
          } else if (!isConfirmation && isOwner && isExecutable) {
            setPay('pay');
          }
        })
        .catch((err) => {
          //error toast
          toast('Failure', 5000, 'Something went wrong', 'error')();
        });
      console.log('!!here');
      sdk
        ?.getTransactionDetails(transaction_hash)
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
          toast('Failure', 5000, 'Something went wrong', 'error')();
        });
    }
  }, [payment_type, providerEth, sender]);

  return (
    <li className="payments-table__row">
      <div className="payments-table__row-content">
        <div className="payments-table__col payments-table__col_type">
          <div className="payments-table__type">
            <div className="payments-table__type-icon">
              <img src={'/img/providers/gnosis.svg'} alt="icon" />
            </div>
            <p className="payments-table__type-name">{payment_type}</p>
          </div>
        </div>
        <div className="payments-table__col payments-table__col_date">
          <p className="payments-table__date">
            <span className="payments-table__date-date">
              {objDate.format('MMM D, YYYY')}
            </span>
            <span className="payments-table__date-time">{objDate.format('HH:mm A')}</span>
          </p>
        </div>
        <div className="payments-table__col payments-table__col_amount">
          <span>{Number(amount).toFixed(2)}</span>
        </div>
        <div className="payments-table__col payments-table__col_currency">
          <span>{`${value?.currency} ` || 'ETH '}</span>
          {/* {value.length > 1 && <span>+{value.length - 1}</span>} */}
        </div>
        <div className="payments-table__col payments-table__col_request">
          <div className="payments-table__user">
            <span className="payments-table__user-name">{sender.slice(0, 7)}</span>
            <span className="payments-table__user-id">@{created_by.slice(0, 7)}</span>
          </div>
        </div>
        <div className="payments-table__col payments-table__col_approved">
          <p className="payments-table__approve">
            <strong>{approvers}</strong> of {confirmationReq} <VerifyIcon />
          </p>
        </div>
        <div className="payments-table__col payments-table__col_status">
          <div className={clsx('payments-table__status', `--${status}`)}>
            <span
              className="payments-table__status-label"
              style={{ cursor: pay === 'pay' || 'confirm' ? 'pointer' : '' }}
              onClick={upcoming ? handlePayOnClick : () => {}}
            >
              {upcoming && payment_type !== 'parcel' && pay}
              {!upcoming && payment_type && 'paid'}
              {upcoming && payment_type === 'parcel' && 'pending'}
              {/* {upcoming && pay} */}
            </span>
          </div>
        </div>
        {payment_type !== 'parcel' && (
          <div
            className="claimBtn"
            onClick={() => {
              window.open(goToURL(chain_id, transactionHash), '_blank');
            }}
          >
            <LinkIcon />
          </div>
        )}
      </div>
    </li>
  );
};

export default PaymentsTableItem;
