import clsx from 'clsx';
import dayjs from 'dayjs';
import { IPayment } from 'utils/types/Payments';
import { daoPaymentObject } from 'store/services/payments/model';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';

const PaymentsTableItem: React.FC<daoPaymentObject> = ({
  id,
  payment_id,
  sender,
  receiver,
  dao,
  amount,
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
}) => {
  const objDate = dayjs(created_at);

  return (
    <li className="payments-table__row">
      <div className="payments-table__row-content">
        <div className="payments-table__col payments-table__col_filter">
          <Checkbox active={true} value={1} />
        </div>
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
          <span>{currency}</span>
        </div>
        <div className="payments-table__col payments-table__col_approved">
          <div className="payments-table__user">
            <span className="payments-table__user-name">{sender.slice(0, 6)}</span>
            <span className="payments-table__user-id">@{created_by.slice(0, 6)}</span>
          </div>
        </div>
        <div className="payments-table__col payments-table__col_status">
          <div className={clsx('payments-table__status', `--${status}`)}>
            <span className="payments-table__status-label">{status}</span>
            <SettingsDropdown className="payments-table__settings">
              <SettingsDropdown.Item className="payments-table__settings-item">
                <span>Delete Payment</span>
              </SettingsDropdown.Item>
              <SettingsDropdown.Item className="payments-table__settings-item">
                <span>Edit Payment</span>
              </SettingsDropdown.Item>
            </SettingsDropdown>
          </div>
        </div>
      </div>
    </li>
  );
};

export default PaymentsTableItem;
