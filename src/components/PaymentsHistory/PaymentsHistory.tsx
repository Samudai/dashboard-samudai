import { useEffect, useState } from 'react';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { iPaymentsTab, paymentsHistory_tabs } from './settings';
import './PaymentsHistory.scss';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import payments_data, { iPaymentData } from './data';
import PaymentsTable from '../PaymentsTable/PaymentsTable'

const PaymentsHistory: React.FC = () => {
  const [data, setData] = useState<iPaymentData[]>([]);
  const [paymentTab, setPaymentTab] = useState<iPaymentsTab>(
    paymentsHistory_tabs[0]
  );

  useEffect(() => {
    setData(
      payments_data.filter(item => item.status === paymentTab.status)
    );
  }, [paymentTab]);

  return (
    <div className="payments-history">
      <header className="payments-history__header">
        <TabNavigation className='payments-history__header-nav'>
          {paymentsHistory_tabs.map((tab) => (
            <TabNavigation.Button
              key={tab.id}
              active={paymentTab.id === tab.id}
              onClick={() => setPaymentTab(tab)}
            >
              {tab.title}
            </TabNavigation.Button>
          ))}
        </TabNavigation>
        <Button className='payments-history__header-btn' color='green'>
          <PlusIcon />
          <span>New Payment</span>
        </Button>
      </header>
      <PaymentsTable 
        className='payments-history__table'
        data={data}
      />
    </div>
  );
};

export default PaymentsHistory;
