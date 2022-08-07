import {
  Header,
  PaymentsHistory,
  PaymentsProviders,
  PaymentsWallets,
} from 'components';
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
