import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AddProvider from './popups/AddProvider';
import { Provider } from '@samudai_xyz/gateway-consumer-types';
import { mockup_providers } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import {
  addProvider as addProviderDispatch,
  providerList,
} from 'store/features/payments/paymentsSlice';
import {
  useAddProviderMutation,
  useGetProviderQuery,
  useUpdateProviderMutation,
} from 'store/services/payments/payments';
import {
  useChangeDefaultMutation,
  useDeleteProviderMutation,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ChangeAddress from 'components/@pages/payments/popups/ChangeAddress';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import { IPaymentProvider } from 'utils/types/Payments';
import './styles/PaymentsProviders.scss';

const PaymentsProviders: React.FC = () => {
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();
  const addProvider = usePopup();
  const changeAddress = usePopup();
  const [changeDefault] = useChangeDefaultMutation();
  const [updateId, setUpdateId] = useState<number>(0);

  const [deleteProvider] = useDeleteProviderMutation();
  const providers = useTypedSelector(providerList);
  const activeDao = useTypedSelector(selectActiveDao);
  const [addProviderApi, { isSuccess }] = useAddProviderMutation();
  const mainProvider = (providers: Provider[]) =>
    providers.filter((item) => item.is_default === true)[0];
  const [main, setMain] = useState<Provider>({} as Provider);
  const [data, setData] = useState<Provider[]>([]);
  const [is_default, setIs_default] = useState<boolean>(false);

  const handleAddProvider = (provider: {
    provider_type: string;
    chain_id: number;
    address: string;
    name: string;
  }) => {
    const payload = {
      ...provider,
      dao_id: daoid!,
      created_by: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
      is_default: providers.length === 0,
    };
    addProviderApi({ provider: payload })
      .unwrap()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
    // dispatch(providerList(res));
    // setData([...data, provider]);
  };

  useEffect(() => {
    setData(providers);
    setMain(mainProvider(providers));
  }, [providers, daoid]);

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
                <p className="payments-desk__name">{item.name}</p>
              </div>
              <div>{item.address.slice(0, 4) + '...' + item.address.slice(63)}</div>
              <div className="payments-desk__settings">
                <SettingsDropdown className="payments-desk__settings-dropdown">
                  <SettingsDropdown.Item className="payments-desk__settings-item">
                    <span>Make it the main</span>
                    <div
                      onClick={() => {
                        changeDefault({
                          providerId: item.id!,
                          daoId: daoid!,
                        });
                      }}
                    >
                      <Switch
                        className="payments-desk__settings-switch"
                        active={main?.id === item.id}
                      />
                    </div>
                  </SettingsDropdown.Item>
                  <SettingsDropdown.Item className="payments-desk__settings-item">
                    <span
                      onClick={() =>
                        deleteProvider(item.id!.toString())
                          .unwrap()
                          .then((res) => console.log(res))
                          .catch((err) => console.error(err))
                      }
                      style={{ cursor: 'pointer' }}
                    >
                      Delete Provider
                    </span>
                  </SettingsDropdown.Item>
                  <SettingsDropdown.Item className="payments-desk__settings-item">
                    <span
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setIs_default(main?.id === item.id);
                        setUpdateId(item.id!);
                        changeAddress.open();
                      }}
                    >
                      Change address
                    </span>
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
      <PopupBox active={changeAddress.active} onClose={changeAddress.close}>
        <ChangeAddress
          onClose={changeAddress.close}
          updateId={updateId}
          is_default={is_default}
        />
      </PopupBox>
    </React.Fragment>
  );
};

export default PaymentsProviders;
