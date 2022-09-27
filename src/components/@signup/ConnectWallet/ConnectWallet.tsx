import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Modal from '../Modal/Modal';
import { Siwe } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import { ethers } from 'ethers';
import { changeAccount, changeJwt, changeProvider } from 'store/features/common/slice';
import { useLoginMutation } from 'store/services/Login/login';
import { useTypedDispatch } from 'hooks/useStore';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectWalletProps } from '../types';
import './ConnectWallet.scss';
import { ceramicInit } from 'utils/ceramic/ceramic';

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onNextModal }) => {
  const dispatch = useTypedDispatch();
  const [domain, setDomain] = useState<string>(window.location.host);
  const [cookies, setCookie] = useCookies(['walletSignature']);
  const [login] = useLoginMutation();

  const navigate = useNavigate();
  const ConnectWalletHandler = async () => {
    try {
      const providerObj: ethers.providers.Web3Provider =
      new ethers.providers.Web3Provider(window.ethereum);
      const signer = providerObj.getSigner();
      const ceramic = await ceramicInit(signer)
      console.log(ceramic)
      const accounts = await signer.getAddress();
      const siwe = new Siwe(providerObj);
      const result = await siwe.walletSignIn(domain);
      console.log('provider:', providerObj);
      dispatch(changeProvider({ provider: providerObj }));
      dispatch(changeAccount({ account: accounts }));
      let expiry = new Date();
      expiry.setTime(expiry.getTime() + 2 * 24 * 60 * 60 * 1000);
      setCookie('walletSignature', result.signature, { path: '/', expires: expiry });
      login({
        walletAddress: accounts,
        chainId: 10,
        member: {
          did: 'User did',
        },
      })
        .unwrap()
        .then((res) => {
          if (res?.data?.member?.username === undefined) {
            // navigate('/dashboard');
            localStorage.setItem(
              'signUp',
              JSON.stringify({
                walletAddress: accounts,
                member_id: res?.data?.member?.member_id || 'test',
              })
            );
            dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
            localStorage.setItem('jwt', `${res?.data?.jwt}`);
            console.log('member does not exist', res?.data?.member?.member_id);
            onNextModal?.();
          } else {
            localStorage.setItem(
              'signUp',
              JSON.stringify({
                walletAddress: accounts,
                member_id: res?.data?.member?.member_id || 'test',
              })
            );
            dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
            localStorage.setItem('jwt', `${res?.data?.jwt}`);
            navigate('/dashboard/1');
            console.log('member exists', res?.data?.member?.member_id);
          }
        });

      // console.log(res);
    } catch (err) {
      console.error(err);
    }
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
            // onNextModal?.();

            // navigate('/dashboard/1');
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
