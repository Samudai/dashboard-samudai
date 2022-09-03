import React, { useState } from 'react';
import { IPaymentProvider } from 'root/@types/Payments';
import { mockup_providers } from 'root/mockup/payments';
import usePopup from 'hooks/usePopup';
import AddProvider from 'components/@popups/AddProvider/AddProvider';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import '../styles/PaymentsProviders.scss';

const PaymentsProviders: React.FC = () => {
  const addProvider = usePopup();
  const [main, setMain] = useState<IPaymentProvider>(mockup_providers[0]);
  const [data, setData] = useState<IPaymentProvider[]>(mockup_providers.slice(0, 1));

  const handleAddProvider = (provider: IPaymentProvider) => {
    setData([...data, provider]);
  };

  return (
    <React.Fragment>
      <div className="payments-desk payments-desk_providers">
        <div className="payments-desk__header">
          <h3 className="payments-desk__header-title">Added Providers</h3>
          <Button className="payments-desk__header-btn" onClick={addProvider.open}>
            <span>Add Provider</span>
          </Button>
        </div>
        <ul className="payments-desk__list">
          {data.map((item) => (
            <li className="payments-desk__item" key={item.id}>
              <div className="payments-desk__label">
                <div className="payments-desk__icon">
                  <img src={item.icon} alt="provider" />
                </div>
                <p className="payments-desk__name">{item.name}</p>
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
                    <span>Delete Provider</span>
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
      <PopupBox active={addProvider.active} onClose={addProvider.close}>
        <AddProvider onSubmit={handleAddProvider} onClose={addProvider.close} />
      </PopupBox>
    </React.Fragment>
  );
};

export default PaymentsProviders;
