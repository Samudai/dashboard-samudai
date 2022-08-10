import { useState } from 'react';
import Button from 'ui/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import './PaymentsWallets.scss';

interface TempData {
  id: number;
  icon: string;
  name: string;
  address: string;
}

const tempData: TempData[] = [
  {
    id: 1,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum',
    address: '0x....',
  },
];

const PaymentsWallets: React.FC = () => {
  const [main, setMain] = useState<TempData>(tempData[0]);
  const [data, setData] = useState<TempData[]>(tempData.slice());

  return (
    <div className="payments-desk payments-desk_wallets">
      <div className="payments-desk__header">
        <h3 className="payments-desk__header-title">Added Wallets</h3>
        <Button className="payments-desk__header-btn">
          <span>Add Wallets</span>
        </Button>
      </div>
      <ul className="payments-desk__list">
        {data.map((item) => (
          <li className="payments-desk__item" key={item.id}>
            <div className="payments-desk__label">
              <div className="payments-desk__icon">
                <img src={item.icon} alt="token" />
              </div>
              <p className="payments-desk__name">{item.name}</p>
            </div>
            <div className="payments-desk__settings">
              <SettingsDropdown
                className="payments-desk__settings-dropdown"
              >
                <SettingsDropdown.Item className="payments-desk__settings-item">
                  <span>Make it the main</span>
                  <Switch
                    className="payments-desk__settings-switch"
                    active={main.id === item.id}
                  />
                </SettingsDropdown.Item>
                <SettingsDropdown.Item className="payments-desk__settings-item">
                  <span>Delete Wallet</span>
                </SettingsDropdown.Item>
                <SettingsDropdown.Item className="payments-desk__settings-item">
                  <span>Change address</span>
                </SettingsDropdown.Item>
              </SettingsDropdown>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentsWallets;
