import React, { useState } from 'react';
import { IPaymentsProvider } from 'root/@types/Payments';
import { toggleAddProvider } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import AddProvider from 'components/@popups/AddProvider/AddProvider';
import Button from 'ui/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import './PaymentsProviders.scss';

const tempData: IPaymentsProvider[] = [
  {
    id: 1,
    icon: '/img/providers/gnosis.svg',
    name: 'Gnosis',
    address: '0x....',
  },
];

const PaymentsProviders: React.FC = () => {
  const dispatch = useTypedDispatch();
  const [main, setMain] = useState<IPaymentsProvider>(tempData[0]);
  const [data, setData] = useState<IPaymentsProvider[]>(tempData.slice());

  const handleTogglePopup = () => {
    dispatch(toggleAddProvider(true));
  };

  const handleAddProvider = (provider: IPaymentsProvider) => {
    setData([...data, provider]);
  };

  return (
    <React.Fragment>
      <AddProvider onSubmit={handleAddProvider} />
      <div className="payments-desk payments-desk_providers">
        <div className="payments-desk__header">
          <h3 className="payments-desk__header-title">Added Providers</h3>
          <Button className="payments-desk__header-btn" onClick={handleTogglePopup}>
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
    </React.Fragment>
  );
};

export default PaymentsProviders;
