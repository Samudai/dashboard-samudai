import Modal from '../Modal/Modal';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectWalletProps } from '../types';
import './ConnectWallet.scss';

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onChangeModal }) => {
  return (
    <Modal>
      <ModalTitle
        icon={require('../icons/wallet.png')}
        title="Connect Wallet"
      />
      <h4 className="connect-wallet__subtitle">Sign in with:</h4>
      <ConnectList className="connect-wallet__connects">
        <ConnectList.Item
          icon="/img/tokens/eth.svg"
          title="Ethereum"
          onClick={() => {}}
        />
        <ConnectList.Item
          icon="/img/tokens/polygon.svg"
          title="Polygon"
          onClick={() => {}}
        />
        <ConnectList.Item
          icon="/img/tokens/solana.svg"
          title="Solana"
          onClick={() => {}}
        />
      </ConnectList>
      <div className="modal-controls connect-wallet__controls">
        <ControlButton title="Next" onClick={onChangeModal} />
      </div>
    </Modal>
  );
};

export default ConnectWallet;
