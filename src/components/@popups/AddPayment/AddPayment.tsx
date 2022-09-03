import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import clsx from 'clsx';
import { IPayment, IPaymentCurrency, IPaymentProvider } from 'types/Payments';
import { mockup_currencies, mockup_providers } from 'root/mockup/payments';
import useInput from 'hooks/useInput';
import CurrencySelect from 'components/payments/elements/CurrencySelect';
import ProviderSelect from 'components/payments/elements/ProviderSelect';
import Button from 'ui/@buttons/Button/Button';
import Complete from 'ui/Complete/Complete';
import Input from 'ui/@form/Input/Input';
import styles from './AddPayment.module.scss';

interface AddPaymentProps {
  onClose?: () => void;
  onSubmit?: (data: IPayment) => void;
}

const AddPayment: React.FC<AddPaymentProps> = ({ onClose, onSubmit }) => {
  const [provider, setProvider] = useState<IPaymentProvider>(mockup_providers[0]);
  const [currency, setCurrency] = useState<IPaymentCurrency>(mockup_currencies[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [receiver, setReceiver] = useInput('');
  const [address, setAddress] = useInput('');
  const [bounty, setBounty] = useInput('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(onSubmit) {
      const date = (new Date()).toISOString()
      onSubmit({
        id: Date.now().toString(),
        amount: +bounty,
        status: 'pay',
        user: {
          id: '1',
          name: 'Alex Alorem'
        },
        currency,
        provider,
        updated_at: date,
        created_at: date
      })
    }
    setComplete(true);
  };

  const handleSelectProvider = (provider: IPaymentProvider) => {
    setProvider(provider);
  };

  const handleSelectCurrency = (currency: IPaymentCurrency) => {
    setCurrency(currency);
  };

  const allowButton = [receiver, address, bounty].every((val) => val.trim() !== '');

  return (
    <React.Fragment>
      {!complete ? (
        <Popup className={styles.root}>
          <PopupTitle
            icon="/img/icons/file.png"
            title={
              <>
                <strong>New</strong> Payment
              </>
            }
          />
          <form className={styles.form} onSubmit={handleSubmit}>
            <PopupSubtitle
              text="Select a Payment Method"
              className={styles.providerTitle}
            />
            <ProviderSelect
              active={provider}
              providers={mockup_providers.filter((i) => i.id !== provider.id)}
              onClickProvider={handleSelectProvider}
              className={styles.provider}
            />
            <Input
              value={receiver}
              className={styles.input}
              inputProps={{
                placeholder: 'Receiver Name',
                onChange: setReceiver,
              }}
            />
            <Input
              value={address}
              className={styles.input}
              inputProps={{
                placeholder: 'Address of the recipient',
                onChange: setAddress,
              }}
            />
            <div className={styles.row}>
              <div className={styles.col}>
                <PopupSubtitle text="Bounty/Payout" className={styles.mSuptitle} />
                <Input
                  value={bounty}
                  className={styles.mInput}
                  inputProps={{
                    placeholder: '$amount',
                    onChange: setBounty,
                  }}
                />
              </div>
              <div className={styles.col}>
                <PopupSubtitle text="Currency" className={styles.mSuptitle} />
                <CurrencySelect
                  className={styles.currency}
                  active={currency}
                  currencies={mockup_currencies.filter((c) => c.id !== currency.id)}
                  onClickCurrency={handleSelectCurrency}
                />
              </div>
            </div>
            {allowButton && (
              <Button type="submit" color="orange" className={styles.submitBtn}>
                <span>Pay</span>
              </Button>
            )}
          </form>
        </Popup>
      ) : (
        <Popup className={styles.root}>
          <PopupTitle icon="/img/icons/complete.png" title="Done" />
          <div className={styles.center}>
            <Complete />
            <p className={styles.sent}>
              The payment has been <span>sent</span>
            </p>
          </div>
          <Button
            color="green"
            onClick={onClose}
            className={clsx(styles.submitBtn, styles.submitBtnComplete)}
          >
            <span>Complete</span>
          </Button>
        </Popup>
      )}
    </React.Fragment>
  );
};

export default AddPayment;
