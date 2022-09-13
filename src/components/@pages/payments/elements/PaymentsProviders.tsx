import React, { useEffect, useState } from 'react';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import { IPaymentProvider } from 'root/@types/Payments';
import { mockup_providers } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import { providerList } from 'store/features/payments/paymentsSlice';
import { addProvider as addProviderDispatch } from 'store/features/payments/paymentsSlice';
import {
  useAddProviderMutation,
  useGetProviderQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddProvider from 'components/@popups/AddProvider/AddProvider';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import '../styles/PaymentsProviders.scss';

const PaymentsProviders: React.FC = () => {
  const dispatch = useTypedDispatch();
  const addProvider = usePopup();
  const providers = useTypedSelector(providerList);
  const activeDao = useTypedSelector(selectActiveDao);
  const [addProviderApi, { isSuccess }] = useAddProviderMutation();
  const mainProvider = (providers: Provider[]) =>
    providers.filter((item) => item.default === true)[0];
  const [main, setMain] = useState<Provider>({} as Provider);
  const [data, setData] = useState<Provider[]>([]);
  const { refetch } = useGetProviderQuery(activeDao);

  const handleAddProvider = (provider: {
    provider_type: string;
    chain_id: number;
    address: string;
  }) => {
    const payload = {
      ...provider,
      dao_id: activeDao,
      created_by: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
      default: providers.length === 0,
    };
    addProviderApi({ provider: payload })
      .unwrap()
      .then(() => refetch());
    // dispatch(providerList(res));
    // setData([...data, provider]);
  };

  useEffect(() => {
    setData(providers);
    setMain(mainProvider(providers));
  }, [providers, activeDao]);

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
                  <img src={'/img/providers/gnosis.svg'} alt="provider" />
                </div>
                <p className="payments-desk__name">{item.provider_type}</p>
              </div>
              <div className="payments-desk__settings">
                <SettingsDropdown className="payments-desk__settings-dropdown">
                  <SettingsDropdown.Item className="payments-desk__settings-item">
                    <span>Make it the main</span>
                    <Switch
                      className="payments-desk__settings-switch"
                      active={main?.id === item.id}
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
