import React, { useState } from 'react';
import clsx from 'clsx';
import { IPaymentsWallet } from 'types/Payments';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch } from 'hooks/useStore';
import AddWallet from 'components/@popups/AddWallet/AddWallet';
import Button from 'ui/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import './PaymentsWallets.scss';

const tempData: IPaymentsWallet[] = [
  {
    id: 1,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum',
    address: '0x....',
  },
];

const PaymentsWallets: React.FC = () => {
  const { activePopup, handlePopupToggle } = usePopup();
  const [main, setMain] = useState<IPaymentsWallet>(tempData[0]);
  const [data, setData] = useState<IPaymentsWallet[]>(tempData.slice());

  const handleAddWallet = (wallet: IPaymentsWallet) => {
    setData([...data, wallet]);
  };

  return (
    <React.Fragment>
      <div className="payments-desk payments-desk_wallets">
        <div className="payments-desk__header">
          <h3 className="payments-desk__header-title">Added Wallets</h3>
          <Button className="payments-desk__header-btn" onClick={handlePopupToggle}>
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
                <p
                  className={clsx('payments-desk__name', {
                    '--main': item.id === main.id,
                  })}
                >
                  {item.name}
                </p>
              </div>
              <div className="payments-desk__settings">
                <SettingsDropdown className="payments-desk__settings-dropdown">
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
      <AddWallet
        active={activePopup}
        onClose={handlePopupToggle}
        onSubmit={handleAddWallet}
      />
    </React.Fragment>
  );
};

export default PaymentsWallets;
