import React, { useState } from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { IPaymentsWallet } from 'root/@types/Payments';
import './AddWallet.scss';
import { PopupShowProps } from '../types';
import Popup from '../components/Popup/Popup';
import useInput from 'hooks/useInput';
import Button from 'ui/Button/Button';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import MarkIcon from 'ui/SVG/MarkIcon';
import PopupTitle from '../components/PopupTitle/PopupTitle';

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

export interface AddWalletProps extends PopupShowProps {
  onSubmit?: (wallet: IPaymentsWallet) => void;
}

const AddWallet: React.FC<AddWalletProps> = ({ onSubmit, active, onClose }) => {
  const [wallet, setWallet] = useState<IPaymentsWallet>(tempData[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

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
    <PopupBox onClose={onClose} active={active} className="add-payments__popup">
      {!complete ? (
        <Popup className="add-payments">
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
          <Button
            className="add-payments__complete-btn"
            color="green"
            onClick={onClose}
          >
            <span>Close</span>
          </Button>
        </Popup>
      )}
    </PopupBox>
  );
};

export default AddWallet;
