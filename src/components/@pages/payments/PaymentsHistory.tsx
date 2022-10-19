import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { NotificationsEnums } from '@samudai_xyz/gateway-consumer-types';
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
  const [paymentsRes, setPaymentsRes] = useState<daoPaymentObject[]>(
    paymentsData?.data?.data || []
  );
  const addPayment = usePopup();
  const [paymentTab, setPaymentTab] = useState<string>(Tabs['Past Transactions']);

  const handleAddPayment = (payment: any) => {
    const paymentMock = {
      dao_id: '5077237c-7b02-4e22-8262-385eeb615e11',
      payment_id: '86e0515d-a931-48e5-80dd-044a48d276aa',
      sender: '0x2AA4b099Ca0412c74A6BB30deF33679A67C4E772',
      receiver: '34dcc5a0-f99a-493b-a08f-c89aa2b6b824',
      value: [
        {
          amount: '0.2',
          currency: 'ETH',
          contract_address: '',
          _id: '634f41080c39700b7e8c7f55',
        },
      ],
      transaction_hash:
        '0x347fa90a20f62d50e94c2ec1122b31599f8f1671b63140767d60680c888a6312',
      initiated_at: '2022-10-19T00:12:54.865Z',
      payment_type: 'gnosis',
      created_by: 'a86af302-02a5-4fe7-9210-8dae289e4b5a',
      status: 'pending',
      chain_id: 5,
      created_at: '2022-10-19T00:12:56.340Z',
      id: '634f41080c39700b7e8c7f54',
    };
    // addPaymentTrigger(payment)
    //   .unwrap()
    //   .then((res) => {
    //     console.log(res);
    sendNotification({
      to: [member_id], // TODO fetch UUID of receive from backend
      for: NotificationsEnums.NotificationFor.ADMIN,
      from: member_id,
      origin: '/payments',
      by: NotificationsEnums.NotificationCreatedby.MEMBER,
      metadata: {
        // id: res.data!.payment_id!,
        id: paymentMock.payment_id,
      },
      type: NotificationsEnums.SocketEventsToService.PAYMENT_CREATED_NOTIFICATION,
    });
    // });
  };

  useEffect(() => {
    refetch();
    setPaymentsRes(paymentsData?.data?.data || []);
  }, [paymentsData, isSuccess, daoid, providerEth]);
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
            onClick={handleAddPayment}
            // onClick={addPayment.toggle}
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
