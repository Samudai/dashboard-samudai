import Header from 'components/Header/Header';
import PaymentsHistory from 'components/PaymentsHistory/PaymentsHistory';
import PaymentsProviders from 'components/PaymentsProviders/PaymentsProviders';
import PaymentsWallets from 'components/PaymentsWallets/PaymentsWallets';
import './Payments.scss';

const Payments: React.FC = (props) => {
  return (
    <div className="page-payments">
      <Header hello />
      <div className="container page-payments__container">
        <div className="page-payments__hr">
          <PaymentsProviders />
          <PaymentsWallets />
        </div>
        <PaymentsHistory />
      </div>
    </div>
  );
};

export default Payments;
