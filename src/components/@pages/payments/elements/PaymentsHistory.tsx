import { useEffect, useState } from 'react';
import { Gnosis } from '@samudai_xyz/web3-sdk';
import { IPayment } from 'root/@types/Payments';
// import { mockup_payments } from 'root/mockup/payments';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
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
  'Past Transactions': 'paid',
  'Upcoming Payments': 'pending',
};

const PaymentsHistory: React.FC = () => {
  const activeDao = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);
  const [addPaymentTrigger] = useAddPaymentsMutation();
  const { data: paymentsData, isSuccess } = useGetPaymentByDaoQuery(activeDao);
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>(
    paymentsData?.data?.data || []
  );
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);

  const handleAddPayment = (payment: addPaymentsRequest) => {
    addPaymentTrigger(payment);
    // .unwrap()
    // .then(() => {
    // });
    // setData([...data, payment]);
  };

  useEffect(() => {
    setPaymentsRes(paymentsData?.data?.data || []);
  }, [paymentsData, isSuccess, activeDao, providerEth]);
  const payments = paymentsRes?.filter((item) => item.status === paymentTab);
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
            className="payments-history__header-btn"
            color="green"
            onClick={addPayment.toggle}
          >
            <PlusIcon />
            <span>New Payment</span>
          </Button>
        </header>
        <PaymentsTable
          className="payments-history__table"
          data={payments}
          upcoming={Tabs['Upcoming Payments'] === paymentTab}
        />
        <PopupBox active={addPayment.active} onClose={addPayment.toggle}>
          <AddPayment onSubmit={handleAddPayment} onClose={addPayment.toggle} />
        </PopupBox>
      </div>
    </>
  );
};

export default PaymentsHistory;
