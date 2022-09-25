import React, { useState } from 'react';
import clsx from 'clsx';
import { IPaymentWallet } from 'utils/types/Payments';
import { mockup_wallets } from 'root/mockup/payments';
import usePopup from 'hooks/usePopup';
import AddWallet from 'components/@popups/AddWallet/AddWallet';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import '../styles/PaymentsWallets.scss';

const PaymentsWallets: React.FC = () => {
  const addWallet = usePopup();
  const [main, setMain] = useState<IPaymentWallet>(mockup_wallets[0]);
  const [data, setData] = useState<IPaymentWallet[]>(mockup_wallets.slice(0, 1));

  const handleAddWallet = (wallet: IPaymentWallet) => {
    setData([...data, wallet]);
  };

  return (
    <React.Fragment>
      <div className="payments-desk payments-desk_wallets">
        <div className="payments-desk__header">
          <h3 className="payments-desk__header-title">Added Wallets</h3>
          <Button className="payments-desk__header-btn" onClick={addWallet.open}>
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
      <PopupBox active={addWallet.active} onClose={addWallet.close}>
        <AddWallet onSubmit={handleAddWallet} onClose={addWallet.close} />
      </PopupBox>
    </React.Fragment>
  );
};

export default PaymentsWallets;
