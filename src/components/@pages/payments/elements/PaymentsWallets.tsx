import React, { useEffect, useState } from 'react';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import clsx from 'clsx';
import { IPaymentWallet } from 'utils/types/Payments';
import { mockup_wallets } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import { walletList } from 'store/features/payments/paymentsSlice';
import { addProvider as addProviderDispatch } from 'store/features/payments/paymentsSlice';
import {
  useAddProviderMutation,
  useChangeDefaultMutation,
  useDeleteProviderMutation,
  useGetProviderQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import ChangeAddress from 'components/@popups/AddProvider/ChangeAddress';
import AddWallet from 'components/@popups/AddWallet/AddWallet';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import '../styles/PaymentsWallets.scss';

const PaymentsWallets: React.FC = () => {
  const addWallet = usePopup();
  const changeAddress = usePopup();
  const wallets = useTypedSelector(walletList);
  const activeDao = useTypedSelector(selectActiveDao);
  const [addProviderApi, { isSuccess }] = useAddProviderMutation();
  const { refetch } = useGetProviderQuery(activeDao);
  const [deleteProvider] = useDeleteProviderMutation();
  const [changeDefault] = useChangeDefaultMutation();

  const mainWallet = (wallets: Provider[]) =>
    wallets.filter((item) => item.is_default === true)[0];
  const [main, setMain] = useState<Provider>({} as Provider);
  const [data, setData] = useState<Provider[]>([]);
  const [updateId, setUpdateId] = useState<number>(0);
  const [is_default, setIs_default] = useState<boolean>(false);

  const handleAddWallet = (wallet: {
    provider_type: string;
    chain_id: number;
    address: string;
    name: string;
  }) => {
    const payload = {
      ...wallet,
      dao_id: activeDao,
      created_by: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
      is_default: wallets.length === 0,
    };
    console.log({ provider: payload });
    addProviderApi({ provider: payload })
      .unwrap()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
    // setData([...data, wallet]);
  };

  useEffect(() => {
    setData(wallets);
    setMain(mainWallet(wallets));
  }, [wallets, activeDao]);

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
                  <img src={'/img/tokens/eth.svg'} alt="token" />
                </div>
                <p
                  className={clsx('payments-desk__name', {
                    '--main': item.id === main?.id,
                  })}
                >
                  {item.name}
                </p>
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
                          daoId: activeDao,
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
                      Delete Wallet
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
      <PopupBox active={addWallet.active} onClose={addWallet.close}>
        <AddWallet onSubmit={handleAddWallet} onClose={addWallet.close} />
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

export default PaymentsWallets;
