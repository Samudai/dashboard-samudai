import { useState } from 'react';
import PaymentsTable from './PaymentsTable';
import { IPayment } from 'utils/types/Payments';
import { mockup_payments } from 'root/mockup/payments';
import usePopup from 'hooks/usePopup';
import AddPayment from 'components/@popups/AddPayment/AddPayment';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import '../styles/PaymentsHistory.scss';

const Tabs = {
  'Past Transactions': 'delivered',
  'Upcoming Payments': 'pay',
};

const PaymentsHistory: React.FC = () => {
  const addPayment = usePopup();
  const [data, setData] = useState<IPayment[]>(mockup_payments.slice());
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);

  const handleAddPayment = (payment: IPayment) => {
    setData([...data, payment]);
  };

  const payments = data.filter((item) => item.status === paymentTab);

  return (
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
          className="payments-history__header-btn"
          color="green"
          onClick={addPayment.toggle}
        >
          <PlusIcon />
          <span>New Payment</span>
        </Button>
      </header>
      <PaymentsTable className="payments-history__table" data={payments} />
      <PopupBox active={addPayment.active} onClose={addPayment.toggle}>
        <AddPayment onSubmit={handleAddPayment} onClose={addPayment.toggle} />
      </PopupBox>
    </div>
  );
};

export default PaymentsHistory;
