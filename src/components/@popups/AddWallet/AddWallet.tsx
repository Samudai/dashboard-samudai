import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import WalletSelect from 'components/payments/elements/WalletSelect';
import { IPaymentWallet } from 'root/@types/Payments';
import { mockup_wallets } from 'root/mockup/payments';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import './AddWallet.scss';

export interface AddWalletProps {
  onClose?: () => void;
  onSubmit?: (wallet: IPaymentWallet) => void;
}

const AddWallet: React.FC<AddWalletProps> = ({ onSubmit, onClose }) => {
  const [wallet, setWallet] = useState<IPaymentWallet>(mockup_wallets[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

  const handleChangeProvider = (wallet: IPaymentWallet) => {
    setWallet(wallet);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (addressValue && onSubmit) {
      onSubmit({
        ...wallet,
        address: addressValue,
      });
      setComplete(true);
    }
  };

  return (
    <React.Fragment>
      {!complete ? (
        <Popup className="add-payments">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/magnifier.png"
            title={
              <>
                <strong>Add</strong> Wallet
              </>
            }
          />
          <form className="add-payments__form" onSubmit={handleSubmit}>
            <WalletSelect
              className='add-payments__select'
              active={wallet}
              wallets={mockup_wallets.filter((item) => item.id !== wallet.id)}
              onClickWallet={handleChangeProvider}
            />
            <Input
              className="add-payments__address"
              value={address}
              title="Address"
              inputProps={{
                placeholder: 'Type your address...',
                name: 'address',
                onChange: setAddress,
                autoComplete: 'off',
              }}
            />
            <Button className="add-payments__submit" type="submit">
              <span>Add</span>
            </Button>
          </form>
        </Popup>
      ) : (
        <Popup className="add-payments add-payments_complete">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={'Done'}
          />
          <div className="add-payments__mark">
            <MarkIcon />
          </div>
          <p className="add-payments__thx">
            Thank you, <strong>{wallet.name}</strong> Wallet added
          </p>
          <Button className="add-payments__complete-btn" color="green" onClick={onClose}>
            <span>Close</span>
          </Button>
        </Popup>
      )}
    </React.Fragment>
  );
};

export default AddWallet;
