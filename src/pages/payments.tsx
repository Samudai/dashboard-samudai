import PaymentsHistory from 'components/@pages/payments/elements/PaymentsHistory';
import PaymentsProviders from 'components/@pages/payments/elements/PaymentsProviders';
import PaymentsWallets from 'components/@pages/payments/elements/PaymentsWallets';
import Header from 'components/Header/Header';
import 'styles/pages/payments.scss';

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
