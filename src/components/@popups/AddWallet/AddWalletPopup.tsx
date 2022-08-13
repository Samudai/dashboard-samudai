import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { IPaymentsWallet } from 'root/@types/Payments';
import { toggleAddWallet } from 'store/features/popup/slice';
import useInput from 'hooks/useInput';
import { useTypedDispatch } from 'hooks/useStore';
import Button from 'ui/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import { AddWalletProps } from './AddWallet';

const tempData: IPaymentsWallet[] = [
  {
    id: 1,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum',
    address: '0x....',
  },
  {
    id: 2,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum 2',
    address: '0x....',
  },
  {
    id: 3,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum 3',
    address: '0x....',
  },
  {
    id: 4,
    icon: '/img/tokens/eth.svg',
    name: 'Ethereum 4',
    address: '0x....',
  },
];

const AddWalletPopup: React.FC<AddWalletProps> = ({ onSubmit }) => {
  const dispatch = useTypedDispatch();
  const [wallet, setWallet] = useState<IPaymentsWallet>(tempData[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

  const handleClose = () => {
    dispatch(toggleAddWallet(false));
  };

  const handleChangeProvider = (wallet: IPaymentsWallet) => {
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
        <Popup onClose={handleClose} className="add-payments">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/magnifier.png"
            title={
              <>
                <strong>Add</strong> Provider
              </>
            }
          />
          <form className="add-payments__form" onSubmit={handleSubmit}>
            <Select className="add-payments__select" closeClickItem closeClickOuside>
              <Select.Button arrow className="add-payments__select-btn">
                <div className="add-payments__select-content">
                  <div className="add-payments__select-img">
                    <img src={wallet.icon} alt="icon" />
                  </div>
                  <p className="add-payments__select-name">{wallet.name}</p>
                </div>
              </Select.Button>
              <Select.List className="add-payments__select-list">
                {tempData
                  .filter((item) => item.id !== wallet.id)
                  .map((wallet) => (
                    <Select.Item
                      key={wallet.id}
                      className="add-payments__select-item"
                      onClick={() => handleChangeProvider(wallet)}
                    >
                      <div className="add-payments__select-content">
                        <div className="add-payments__select-img">
                          <img src={wallet.icon} alt="icon" />
                        </div>
                        <p className="add-payments__select-name">{wallet.name}</p>
                      </div>
                    </Select.Item>
                  ))}
              </Select.List>
            </Select>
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
        <Popup onClose={handleClose} className="add-payments add-payments_complete">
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
          <Button
            className="add-payments__complete-btn"
            color="green"
            onClick={handleClose}
          >
            <span>Close</span>
          </Button>
        </Popup>
      )}
    </React.Fragment>
  );
};

export default AddWalletPopup;
