import React, { useState } from 'react';
import Select from 'react-select';
import {
  GnosisChainValues,
  IChainList,
  IProviderList,
  ParcelChainValues,
  providerValues,
} from '../utils/providerConstants';
import { paymentsSelectStyles } from '../utils/selectStyles';
import { Gnosis } from '@samudai_xyz/web3-sdk';
import { selectProvider } from 'store/features/common/slice';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import MarkIcon from 'ui/SVG/MarkIcon';
import PaymentsCustomControl from '../PaymentsCustomControl';
import '../styles/AddProvider.scss';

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
  const providerEth = useTypedSelector(selectProvider);
  const [provider, setProvider] = useState<IProviderList>(providerValues[0]);
  const [chain, setChain] = useState<IChainList>(GnosisChainValues[0]);
  const [complete, setComplete] = useState<boolean>(false);
  const [address, setAddress, addressValue] = useInput('');
  const [name, setName, nameValue] = useInput('');

  const handleChangeProvider = (provider: IProviderList) => {
    setProvider(provider);
  };
  const handleChangeChain = (chain: IChainList) => {
    setChain(chain);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (addressValue && onSubmit) {
      if (!!providerEth && provider.value === 'gnosis') {
        const gnosis = new Gnosis(providerEth, chain.chain_id);
        const result = await gnosis.verifySafe(addressValue);
        if (result) {
          onSubmit({
            provider_type: provider.value,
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
          provider_type: provider.value,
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
            <Select
              className="add-payments__provider-select"
              defaultValue={providerValues[0]}
              formatOptionLabel={PaymentsCustomControl}
              isSearchable={false}
              styles={paymentsSelectStyles}
              options={providerValues}
              value={provider}
              onChange={(value) => setProvider(value as IProviderList)}
            />
            <Input
              className="add-payments__address"
              value={name}
              title="Name"
              placeholder="Type the name of the provider..."
              name="address"
              onChange={setName}
              autoComplete="off"
            />
            <Input
              className="add-payments__address"
              value={address}
              title="Address"
              placeholder="Type your address..."
              name="address"
              onChange={setAddress}
              autoComplete="off"
            />
            <PopupSubtitle text="Chain" className='add-payments__chain-subtitle' />
            <Select
              formatOptionLabel={PaymentsCustomControl}
              isSearchable={false}
              styles={paymentsSelectStyles}
              options={(provider.name === 'gnosis'
                ? GnosisChainValues
                : ParcelChainValues
              ).filter((i) => i.id !== chain.id)}
              value={chain}
              onChange={(value) => setChain(value as IChainList)}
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
            Thank you, <strong>{provider.value}</strong> provider added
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
