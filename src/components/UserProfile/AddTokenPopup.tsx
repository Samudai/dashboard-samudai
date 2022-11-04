import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { Payout, TaskResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';
import { Subdomain } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import { selectProvider, selectUserName } from 'store/features/common/slice';
import { useUpdateSubDomainMutation } from 'store/services/userProfile/userProfile';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import styles from 'components/@popups/ProjectCreate/ProjectCreate.module.scss';
import ProjectSelect from 'components/@popups/ProjectImport/elements/ProjectSelect';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import MarkIcon from 'ui/SVG/MarkIcon';
import { cutText } from 'utils/format';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import PaySmallComponent from './PaySmallComponent';
import './styles/ClaimSubdomain.scss';

interface IProps {
  onClose: () => void;
}

interface dep {
  id: string;
  name: string;
}

const chains: IChainList[] = [
  {
    id: 10,
    network: 'EVM',
    name: 'Ethereum',
    chain_id: 1,
    type: 'mainnet',
    currency: 'ETH',
    value: 'ethereum',
  },
  {
    id: 13,
    network: 'EVM',
    name: 'Polygon',
    chain_id: 137,
    type: 'mainnet',
    currency: 'MATIC',
    value: 'polygon',
  },
  {
    id: 17,
    network: 'EVM',
    name: 'Goerli',
    chain_id: 5,
    type: 'testnet',
    currency: 'GOR',
    value: 'goerli',
  },
];

interface IChainList {
  id: number;
  network: string;
  name: string;
  chain_id: number;
  type: string;
  currency: string;
  value: string;
}

const AddToken: React.FC<IProps> = ({ onClose }) => {
  const [load, setLoad] = useState<boolean>(false);

  const [token, setToken] = useState<dep>({} as dep);
  const [tokenDropDown, setTokenDropDown] = useState<dep[]>([] as dep[]);
  const [title, setTitle] = useInput('');
  const [value, setValue] = useInput('');

  useEffect(() => {
    setTokenDropDown(
      chains.map((chain) => ({ id: chain.value, name: chain.name, value: chain.value }))
    );
    setToken(
      chains.map((chain) => ({
        id: chain.value,
        name: chain.name,
        value: chain.value,
      }))[0]
    );
  }, []);

  return (
    <>
      {
        <Popup className={styles.root}>
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={'Add Token'}
          />
          <PopupSubtitle className={styles.subtitle} text="Select Chain" />
          <ProjectSelect
            value={token}
            options={tokenDropDown}
            onChange={(item) => setToken(item)}
          />
          <PopupSubtitle className={styles.subtitle} text="Enter Contract Address" />
          <Input
            value={title}
            className={styles.inputTitle}
            placeholder="Address..."
            onChange={setTitle}
          />
          <PopupSubtitle className={styles.subtitle} text="Token" />

          <Input
            value={value}
            className={styles.inputTitle}
            placeholder=""
            onChange={setValue}
            disabled
          />

          <div
            style={{ display: 'flex', justifyContent: 'space-around', marginTop: '30px' }}
          >
            <Button>LookUp</Button>
            <Button>Add Token</Button>
          </div>
        </Popup>
      }
      {load && <Loader />}
    </>
  );
};

export default AddToken;
