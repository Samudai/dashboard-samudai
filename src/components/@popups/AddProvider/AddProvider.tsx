import React, { useEffect, useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import { Gnosis, Parcel } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import { IPaymentProvider } from 'root/@types/Payments';
import { mockup_providers } from 'root/mockup/payments';
import { selectActiveDao, selectProvider } from 'store/features/common/slice';
import { chainList, providerList } from 'store/features/payments/paymentsSlice';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import ChainSelect from 'components/payments/elements/ChainSelect';
import ProviderSelect from 'components/payments/elements/ProviderSelect';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import MarkIcon from 'ui/SVG/MarkIcon';
import {
  GnosisChainValues,
  IChainList,
  IProviderList,
  ParcelChainValues,
  providerValues,
} from './constants';
import './AddProvider.scss';

export interface AddProviderProps {
  onClose?: () => void;
  onSubmit?: (provider: {
    provider_type: string;
    chain_id: number;
    address: string;
    name: string;
  }) => void;
}

const AddProvider: React.FC<AddProviderProps> = ({ onSubmit, onClose }) => {
  // const ChainValues = useTypedSelector(chainList);
  // const activeData = useTypedSelector(selectActiveDao);
  const providerEth = useTypedSelector(selectProvider);
  const [provider, setProvider] = useState<IProviderList>(providerValues[0]);
  const [chain, setChain] = useState<IChainList>(GnosisChainValues[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');
  const [name, setName, nameValue] = useInput('');
  const [addDisable, setAddDisable] = useState<boolean>(true);

  const handleChangeProvider = (provider: IProviderList) => {
    setProvider(provider);
  };
  const handleChangeChain = (chain: IChainList) => {
    setChain(chain);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (addressValue && onSubmit) {
      if (!!providerEth && provider.name === 'gnosis') {
        const gnosis = new Gnosis(providerEth, chain.chain_id);
        const result = await gnosis.verifySafe(addressValue);
        if (result) {
          onSubmit({
            provider_type: provider.name,
            chain_id: chain.chain_id,
            address: addressValue,
            name: nameValue,
          });
          setComplete(true);
        } else {
          console.error('Verify Safe Error: Please check the address');
        }
      } else {
        onSubmit({
          // TODO parcel check needs to be added
          provider_type: provider.name,
          chain_id: chain.chain_id,
          address: addressValue,
          name: nameValue,
        });
        setComplete(true);
      }
    }
  };
  // useEffect(() => {
  //   setChain(ChainValues[0]);
  // }, [activeData]); //TODO add ChainValues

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
              providers={providerValues.filter((i) => i.id !== provider.id)}
              onClickProvider={handleChangeProvider}
              className="add-payments__select"
            />
            <Input
              className="add-payments__address"
              value={name}
              title="Name"
              inputProps={{
                placeholder: 'Type the name of the provider...',
                name: 'address',
                onChange: setName,
                autoComplete: 'off',
              }}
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
            <ChainSelect
              active={chain}
              providers={(provider.name === 'gnosis'
                ? GnosisChainValues
                : ParcelChainValues
              ).filter((i) => i.id !== chain.id)}
              onClickProvider={handleChangeChain}
              className="add-payments__select"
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
