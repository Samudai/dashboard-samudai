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
  useGetProviderQuery,
} from 'store/services/payments/payments';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import AddWallet from 'components/@popups/AddWallet/AddWallet';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import Switch from 'ui/Switch/Switch';
import '../styles/PaymentsWallets.scss';

const PaymentsWallets: React.FC = () => {
  const addWallet = usePopup();
  const wallets = useTypedSelector(walletList);
  const activeDao = useTypedSelector(selectActiveDao);
  const [addProviderApi, { isSuccess }] = useAddProviderMutation();
  const { refetch } = useGetProviderQuery(activeDao);

  const mainWallet = (wallets: Provider[]) =>
    wallets.filter((item) => item.default === true)[0];
  const [main, setMain] = useState<Provider>({} as Provider);
  const [data, setData] = useState<Provider[]>([]);

  const handleAddWallet = (wallet: {
    provider_type: string;
    chain_id: number;
    address: string;
  }) => {
    const payload = {
      ...wallet,
      dao_id: activeDao,
      created_by: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
      default: wallets.length === 0,
    };
    console.log({ provider: payload });
    addProviderApi({ provider: payload })
      .unwrap()
      .then(() => refetch());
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
                  {item.provider_type}
                </p>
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
