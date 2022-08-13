import useInput from 'hooks/useInput';
import { useTypedDispatch } from 'hooks/useStore';
import React, { useState } from 'react';
import { IPaymentsProvider } from 'root/@types/Payments';
import { toggleAddProvider } from 'store/features/popup/slice';
import Button from 'ui/Button/Button';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import MarkIcon from 'ui/SVG/MarkIcon';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { AddProviderProps } from './AddProvider';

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

const AddProviderPopup: React.FC<AddProviderProps> = ({
  onSubmit
}) => {
  const dispatch = useTypedDispatch();
  const [provider, setProvider] = useState<IPaymentsProvider>(tempData[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

  const handleClose = () => {
    dispatch(toggleAddProvider(false));
  };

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
            Thank you, <strong>{provider.name}</strong> provider added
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

export default AddProviderPopup;
