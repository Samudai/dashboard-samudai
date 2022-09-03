import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { IPaymentProvider } from 'root/@types/Payments';
import { mockup_providers } from 'root/mockup/payments';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import './AddProvider.scss';
import ProviderSelect from 'components/payments/elements/ProviderSelect';

export interface AddProviderProps {
  onClose?: () => void;
  onSubmit?: (provider: IPaymentProvider) => void;
}

const AddProvider: React.FC<AddProviderProps> = ({ onSubmit, onClose }) => {
  const [provider, setProvider] = useState<IPaymentProvider>(mockup_providers[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');

  const handleChangeProvider = (provider: IPaymentProvider) => {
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
            <ProviderSelect 
              active={provider}
              providers={mockup_providers.filter(i => i.id !== provider.id)}
              onClickProvider={handleChangeProvider}
              className="add-payments__select"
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
            Thank you, <strong>{provider.name}</strong> provider added
          </p>
          <Button className="add-payments__complete-btn" color="green" onClick={onClose}>
            <span>Close</span>
          </Button>
        </Popup>
      )}
    </React.Fragment>
  );
};

export default AddProvider;
