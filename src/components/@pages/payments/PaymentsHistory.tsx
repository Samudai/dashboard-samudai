import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMemberIdfromAddress } from '../../../utils/utils';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
import { Gnosis } from '@samudai_xyz/web3-sdk';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { addPaymentsRequest, daoPaymentObject } from 'store/services/payments/model';
import {
  useAddPaymentsMutation,
  useGetPaymentByDaoQuery,
  useLazyGetPaymentByDaoQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import AddPayment from 'components/@pages/payments/popups/AddPayment';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import sendNotification from 'utils/notification/sendNotification';
import { IPayment } from 'utils/types/Payments';
import { getMemberId } from 'utils/utils';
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
  const member_id = getMemberId();
  const {
    data: paymentsData,
    isSuccess,
    refetch,
    isFetching,
  } = useGetPaymentByDaoQuery(daoid!);
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>([]);
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);
  const [temp, setTemp] = useState<boolean>(false);

  const handleAddPayment = (payment: any) => {
    addPaymentTrigger(payment)
      .unwrap()
      .then(async (res) => {
        console.log(res);
        // const receiver = await getMemberIdfromAddress(res.data!.receiver);
        sendNotification({
          to: [res.data!.receiver],
          for: NotificationsEnums.NotificationFor.ADMIN,
          from: member_id,
          origin: '/payments',
          by: NotificationsEnums.NotificationCreatedby.MEMBER,
          metadata: {
            id: res.data!.payment_id!,
            // id: paymentMock.payment_id,
          },
          type: NotificationsEnums.SocketEventsToService.PAYMENT_CREATED_NOTIFICATION,
        });
      });
  };

  useEffect(() => {
    refetch();
    setPaymentsRes(paymentsData?.data || []);
  }, [paymentsData, isSuccess, daoid, activeDao, temp]);
  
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
            // onClick={handleAddPayment}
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
            setTemp={setTemp}
            temp={temp}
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
