import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import clsx from 'clsx';
import { IPayment, IPaymentCurrency, IPaymentProvider } from 'types/Payments';
import { mockup_currencies, mockup_providers } from 'root/mockup/payments';
import { selectActiveDao } from 'store/features/common/slice';
import { providerList } from 'store/features/payments/paymentsSlice';
import { addPaymentsRequest } from 'store/services/payments/model';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import CurrencySelect from 'components/payments/elements/CurrencySelect';
import ProviderSelect from 'components/payments/elements/ProviderSelect';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Complete from 'ui/Complete/Complete';
import styles from './AddPayment.module.scss';

interface AddPaymentProps {
  onClose?: () => void;
  onSubmit?: (data: addPaymentsRequest) => void;
}
interface IProviderList {
  id: number;
  name: string;
}
const providerValues = [
  { id: 1, name: 'Gnosis' },
  { id: 2, name: 'Parcel' },
];

const AddPayment: React.FC<AddPaymentProps> = ({ onClose, onSubmit }) => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [provider, setProvider] = useState<IProviderList>(providerValues[0]);
  const [currency, setCurrency] = useState<IPaymentCurrency>(mockup_currencies[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [receiver, setReceiver] = useInput('');
  const [address, setAddress] = useInput('');
  const [bounty, setBounty] = useInput('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onSubmit) {
      const date = new Date().toISOString();
      onSubmit({
        payment: {
          sender: '0x484f744e6AEF1152CFfd03177962b23dE488c58D',
          receiver: address,
          currency: currency.currency,
          amount: bounty,
          dao: activeDao,
          task_id: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
          transaction_hash: '',
          payment_type: provider.name,
          initiated_at: date,
          created_by: 'cd40455c-ac28-4cca-9519-459c3e10ccd8',
          status: 'pending',
        },
      });
      setComplete(true);
    }
  };

  const handleSelectProvider = (provider: IProviderList) => {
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
              providers={providerValues.filter((i) => i.id !== provider.id)}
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
