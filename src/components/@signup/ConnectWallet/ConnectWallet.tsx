import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../Modal/Modal';
import { Siwe } from '@samudai_xyz/web3-sdk';
import { ethers } from 'ethers';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectWalletProps } from '../types';
import './ConnectWallet.scss';

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onNextModal }) => {
  const [domain, setDomain] = useState<string>(window.location.host);
  const [provider, setProvider] = useState<ethers.providers.Web3Provider | null>(null);

  const navigate = useNavigate();
  const ConnectWalletHandler = async () => {
    const provider: ethers.providers.Web3Provider = new ethers.providers.Web3Provider(
      window.ethereum
    );
    const accounts = await provider.send('eth_requestAccounts', []);
    setProvider(provider);
    const siwe = new Siwe(provider);
    const result = await siwe.walletSignIn(domain);
    console.log('result', result);
  };
  return (
    <Modal>
      <ModalTitle icon="/img/icons/wallet.png" title="Connect Wallet" />
      {/* <h4 className="connect-wallet__subtitle">Sign in with:</h4> */}
      <ConnectList className="connect-wallet__connects">
        <ConnectList.Item
          className="connect-wallet__connects-item"
          icon="/img/tokens/eth.svg"
          title="Ethereum"
          onClick={() => {
            ConnectWalletHandler();
            navigate('/dashboard/1');
          }}
        />
        <ConnectList.Item
          className="connect-wallet__connects-item"
          icon="/img/tokens/polygon.svg"
          title="Polygon"
          onClick={() => {}}
        />
        <ConnectList.Item
          className="connect-wallet__connects-item"
          icon="/img/tokens/solana.svg"
          title="Solana"
          onClick={() => {}}
        />
      </ConnectList>
      {/* <div className="modal-controls connect-wallet__controls">
        <ControlButton title="Next" onClick={onNextModal} />
      </div> */}
    </Modal>
  );
};

export default ConnectWallet;
