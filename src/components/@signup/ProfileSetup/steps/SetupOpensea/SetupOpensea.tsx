import { useEffect, useState } from 'react';
import { NFTProfile, NFTProfileTypes } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import { SignUpStateGetSet } from 'pages/sign-up/types';
import { selectAccount, selectProvider } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import Modal from 'components/@signup/Modal/Modal';
import { ControlButton, ModalTitle } from 'components/@signup/elements';
import BackButton from 'components/@signup/elements/BackButton/BackButton';
// import data from './data';
import './SetupOpensea.scss';

interface DataTemp {
  id: number;
  img: string;
}

type SetupOpenseaProps = SignUpStateGetSet & {
  active: boolean;
  onClose: () => void;
};

const SetupOpensea: React.FC<SetupOpenseaProps> = ({
  state,
  active,
  onClose,
  setState,
}) => {
  interface IData {
    id: number;
    img: string;
  }
  const provider = useTypedSelector(selectProvider);
  const account = useTypedSelector(selectAccount);
  const [data, setData] = useState<IData[]>([]);
  const [sdk, setSdk] = useState<NFTProfile>();

  const sdkInitialize = async () => {
    let chainId: number = await provider!.getNetwork().then((network) => network.chainId);
    setSdk(new NFTProfile(chainId));
    const res: any = await sdk?.getNFTProfilePPs(account!);
    const output = res.ownedNfts.map((val: any) => {
      return {
        id: Number(val.tokenId),
        img: val.rawMetadata.image,
      };
    });
    console.log(output)
    setData(output);
  };

  useEffect(() => {
    sdkInitialize();
  }, []);


  const [selected, setSelected] = useState<IData | null>(null);

  const onToggleSelected = (item: IData) => {
    if (item.id === selected?.id) {
      setSelected(null);
      return;
    }
    console.log(item);
    setSelected(item);
  };

  const onSetImage = ({ img: item }: IData) => {
    console.log(state)
    setState((prev) => ({ ...prev, img:item }));
    console.log(state)
    onClose();
  };

  return active ? (
    <Modal className="setup-opensea">
      <div className="setup-opensea__header">
        <BackButton className="setup-opensea__back" onClick={onClose} />
      </div>
      <ModalTitle
        icon={require('components/@signup/icons/Opensea.png')}
        suptitle="Step 1/5"
        title="Use NFT OpenSea"
      />
      <div className="setup-opensea__nfts">
        <ul className="setup-opensea__list">
          {data.map((item, id) => (
            <li
              className={clsx(
                'setup-opensea__item',
                selected?.id === item.id && '--selected'
              )}
              key={id}
              onClick={() => onToggleSelected(item)}
            >
              <div className="setup-opensea__img-wrapper">
                <div className="setup-opensea__img">
                  <img src={item.img} alt="img" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="modal-controls setup-opensea__controls">
        <ControlButton
          title="Use"
          disabled={selected === null}
          onClick={() => selected && onSetImage(selected)}
        />
      </div>
    </Modal>
  ) : null;
};

export default SetupOpensea;
