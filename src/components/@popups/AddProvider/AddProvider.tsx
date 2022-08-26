import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { IPaymentsProvider } from 'root/@types/Payments';
import useInput from 'hooks/useInput';
import Button from 'ui/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import { PopupShowProps } from '../types';
import './AddProvider.scss';

const tempData: IPaymentsProvider[] = [
  {
    id: 1,
    icon: '/img/providers/gnosis.svg',
    name: 'Gnosis',
    address: '0x....',
  },
  {
    id: 2,
    icon: '/img/providers/gnosis.svg',
    name: 'Gnosis 2',
    address: '0x....',
  },
  {
    id: 3,
    icon: '/img/providers/gnosis.svg',
    name: 'Gnosis 3',
    address: '0x....',
  },
  {
    id: 4,
    icon: '/img/providers/gnosis.svg',
    name: 'Gnosis 4',
    address: '0x....',
  },
];
export interface AddProviderProps extends PopupShowProps {
  onSubmit?: (provider: IPaymentsProvider) => void;
}

const AddProvider: React.FC<AddProviderProps> = ({ onSubmit, active, onClose }) => {
  const [provider, setProvider] = useState<IPaymentsProvider>(tempData[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

  const handleChangeProvider = (provider: IPaymentsProvider) => {
    setProvider(provider);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (addressValue && onSubmit) {
      onSubmit({
        ...provider,
        address: addressValue,
      });
      setComplete(true);
    }
  };

  return (
    <PopupBox active={active} onClose={onClose} className="add-payments__popup">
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
                    <img src={provider.icon} alt="icon" />
                  </div>
                  <p className="add-payments__select-name">{provider.name}</p>
                </div>
              </Select.Button>
              <Select.List className="add-payments__select-list">
                {tempData
                  .filter((item) => item.id !== provider.id)
                  .map((provider) => (
                    <Select.Item
                      key={provider.id}
                      className="add-payments__select-item"
                      onClick={() => handleChangeProvider(provider)}
                    >
                      <div className="add-payments__select-content">
                        <div className="add-payments__select-img">
                          <img src={provider.icon} alt="icon" />
                        </div>
                        <p className="add-payments__select-name">{provider.name}</p>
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
            Thank you, <strong>{provider.name}</strong> provider added
          </p>
          <Button className="add-payments__complete-btn" color="green" onClick={onClose}>
            <span>Close</span>
          </Button>
        </Popup>
      )}
    </PopupBox>
  );
};

export default AddProvider;
