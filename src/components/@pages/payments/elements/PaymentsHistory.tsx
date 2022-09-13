import { IPayment } from 'utils/types/Payments';
import { useEffect, useState } from 'react';
import { mockup_payments } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import { addPaymentsRequest, daoPaymentObject } from 'store/services/payments/model';
import {
  useAddPaymentsMutation,
  useGetPaymentByDaoQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import AddPayment from 'components/@popups/AddPayment/AddPayment';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import PaymentsTable from './PaymentsTable';
import '../styles/PaymentsHistory.scss';

const Tabs = {
  'Past Transactions': 'delivered',
  'Upcoming Payments': 'pending',
};

const PaymentsHistory: React.FC = () => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [addPaymentTrigger] = useAddPaymentsMutation();
  const { refetch } = useGetPaymentByDaoQuery(activeDao);
  const { data: paymentsData, isSuccess } = useGetPaymentByDaoQuery(activeDao);
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>(
    paymentsData?.data?.data || []
  );
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);

  const handleAddPayment = (payment: addPaymentsRequest) => {
    addPaymentTrigger(payment)
      .unwrap()
      .then(() => {
        refetch();
      });
    // setData([...data, payment]);
  };

  useEffect(() => {
    if (isSuccess) {
      setPaymentsRes(paymentsData?.data?.data || []);
    }
  }, [paymentsData, isSuccess]);
  const payments = paymentsRes?.filter((item) => item.status === paymentTab);
  return (
    <>
      (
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
      )
    </>
  );
};

export default PaymentsHistory;
