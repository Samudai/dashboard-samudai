import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProviderDetails } from './model/model';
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
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import Hint from 'ui/hint/hint';
import { IPaymentProvider } from 'utils/types/Payments';
import { getMemberId } from 'utils/utils';
import './styles/PaymentsProviders.scss';

const PaymentsProviders: React.FC = () => {
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();
  const addProvider = usePopup();
  const changeAddress = usePopup();
  const [changeDefault, { isLoading: providerLoader2 }] = useChangeDefaultMutation();
  const [selectedProvider, setSelectedProvider] = useState<ProviderDetails>(
    {} as ProviderDetails
  );

  const [deleteProvider, { isLoading: providerLoader1 }] = useDeleteProviderMutation();
  const providers = useTypedSelector(providerList);
  const activeDao = useTypedSelector(selectActiveDao);
  const [addProviderApi, { isSuccess, isLoading: providerLoader3 }] =
    useAddProviderMutation();
  const mainProvider = (providers: Provider[]) =>
    providers.filter((item) => item.is_default === true)[0];
  const [main, setMain] = useState<Provider>({} as Provider);
  const [data, setData] = useState<Provider[]>([]);
  const [is_default, setIs_default] = useState<boolean>(false);
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);

  const handleAddProvider = (provider: {
    provider_type: string;
    chain_id: number;
    address: string;
    name: string;
  }) => {
    setIsDataLoaded(false);
    const payload = {
      ...provider,
      dao_id: daoid!,
      created_by: getMemberId(),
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
    setIsDataLoaded(true);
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
          {providerLoader1 || providerLoader2 || providerLoader3 || !isDataLoaded ? (
            <Loader />
          ) : (
            data.map((item) => (
              <li className="payments-desk__item" key={item.id}>
                <Hint text={item.address} maxWidth={600} margin={2}>
                  <div className="payments-desk__label">
                    <div className="payments-desk__icon">
                      <img src={'/img/providers/gnosis.svg'} alt="provider" />
                    </div>
                    <p className="payments-desk__name">{item.name}</p>
                  </div>
                </Hint>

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
                          setSelectedProvider({
                            name: item.name,
                            address: item.address,
                            id: item.id!,
                            chain_id: item.chain_id,
                            provider_type: item.provider_type,
                          });
                          changeAddress.open();
                        }}
                      >
                        Change address
                      </span>
                    </SettingsDropdown.Item>
                  </SettingsDropdown>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
      <PopupBox active={addProvider.active} onClose={addProvider.close}>
        <AddProvider onSubmit={handleAddProvider} onClose={addProvider.close} />
      </PopupBox>
      <PopupBox active={changeAddress.active} onClose={changeAddress.close}>
        <ChangeAddress
          onClose={changeAddress.close}
          selectedProvider={selectedProvider}
          is_default={is_default}
        />
      </PopupBox>
    </React.Fragment>
  );
};

export default PaymentsProviders;
