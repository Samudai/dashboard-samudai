import { useState } from 'react';
import clsx from 'clsx';
import { SignUpStateGetSet } from 'pages/sign-up/types';
import Modal from 'components/@signup/Modal/Modal';
import { ControlButton, ModalTitle } from 'components/@signup/elements';
import BackButton from 'components/@signup/elements/BackButton/BackButton';
import data from './data';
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
  const [selected, setSelected] = useState<DataTemp | null>(null);

  const onToggleSelected = (item: DataTemp) => {
    if (item.id === selected?.id) {
      setSelected(null);
      return;
    }
    setSelected(item);
  };

  const onSetImage = ({img}: DataTemp) => {
    setState((prev) => ({ ...prev, img }))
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
          title='Use'
          disabled={selected === null}
          onClick={() => selected && onSetImage(selected)}
        />
      </div>
    </Modal>
  ) : null;
};

export default SetupOpensea;
