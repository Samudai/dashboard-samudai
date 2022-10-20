import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Gnosis } from '@samudai_xyz/web3-sdk';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { addPaymentsRequest, daoPaymentObject } from 'store/services/payments/model';
import {
  useAddPaymentsMutation,
  useGetPaymentByDaoQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import AddPayment from 'components/@pages/payments/popups/AddPayment';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { IPayment } from 'utils/types/Payments';
import PaymentsTable from './PaymentsTable';
import './styles/PaymentsHistory.scss';

const Tabs = {
  'Past Transactions': 'paid',
  'Upcoming Payments': 'pending',
};

const PaymentsHistory: React.FC = () => {
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);
  const [addPaymentTrigger, { isLoading }] = useAddPaymentsMutation();
  const {
    data: paymentsData,
    isSuccess,
    refetch,
    isFetching,
  } = useGetPaymentByDaoQuery(daoid!);
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>([]);
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);

  const handleAddPayment = (payment: addPaymentsRequest) => {
    addPaymentTrigger(payment);
  };

  useEffect(() => {
    refetch();
    setPaymentsRes(paymentsData?.data || []);
  }, [paymentsData, isSuccess, daoid]);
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
        {isSuccess && (
          <PaymentsTable
            className="payments-history__table"
            data={payments}
            upcoming={Tabs['Upcoming Payments'] === paymentTab}
          />
        )}
        <PopupBox active={addPayment.active} onClose={addPayment.toggle}>
          <AddPayment onSubmit={handleAddPayment} onClose={addPayment.toggle} />
        </PopupBox>
      </div>
    </>
  );
};

export default PaymentsHistory;
