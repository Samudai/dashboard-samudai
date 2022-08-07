import Button from 'ui/Button/Button';
import DetailIcon from 'ui/SVG/DotsIcon';
import './PaymentsWallets.scss';

const PaymentsWallets: React.FC = () => {
  return (
    <div className="payments-desk payments-desk_wallets">
      <div className="payments-desk__header">
        <h3 className="payments-desk__header-title">Added Wallets</h3>
        <Button className="payments-desk__header-btn">
          <span>Add Wallets</span>
        </Button>
      </div>
      <ul className="payments-desk__list">
        <li className="payments-desk__item">
          <div className="payments-desk__label">
            <div className="payments-desk__icon">
              <img src="/img/tokens/eth.svg" alt="token" />
            </div>
            <p className="payments-desk__name">
              Ethereum
            </p>
          </div>
          <div className="payments-desk__settings">
            <button className="payments-desk__settings-btn">
              <DetailIcon type="vertical" />
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default PaymentsWallets;