import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ceramicInit } from './ceramic/ceramic';
import connectSocket from './notification/connectSocket';
import { Siwe } from '@samudai_xyz/web3-sdk';
import axios from 'axios';
import { ethers } from 'ethers';
import Web3Modal from 'web3modal';
import {
  changeAccount,
  changeActiveDao,
  changeJwt,
  changeProvider,
} from 'store/features/common/slice';
import store from 'store/store';
import Loader from 'components/Loader/Loader';

require('dotenv').config();

const ConnectWalletComp: React.FC = () => {
  const web3modal = new Web3Modal({ cacheProvider: true });
  const navigate = useNavigate();
  let location = useLocation();
  const url = window.location.href.replace(window.location.origin, '');
  const connectWallet = async () => {
    try {
      const web3Provider = await web3modal.connect();
      const provider = new ethers.providers.Web3Provider(web3Provider);
      const signer = provider.getSigner();
      const account = await signer.getAddress();
      console.log('provider:', provider);
      store.dispatch(changeProvider({ provider: provider }));
      store.dispatch(changeAccount({ account: account }));
      localStorage.getItem('did');
      const localData = localStorage.getItem('signUp');
      const parsedData = JSON.parse(localData!);
      const discord = parsedData.discord;
      const activeDAO = store.getState().commonReducer.activeDao;
      window.location.pathname !==
        ('/gcaluser' ||
          '/gcaldao' ||
          '/githubuser' ||
          '/githuborg' ||
          '/notion' ||
          '/discordtemp' ||
          '/botstemp') &&
        axios
          .post(`${process.env.REACT_APP_GATEWAY}api/member/login`, {
            walletAddress: account,
            chainId: 10,
            member: {
              did: localStorage.getItem('did'),
            },
          })
          .then(({ data: res }) => {
            store.dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
            localStorage.setItem('jwt', `${res?.data?.jwt}`);
            localStorage.setItem(
              'signUp',
              JSON.stringify({
                walletAddress: account,
                member_id: res?.data?.member?.member_id || 'test',
                discord: discord,
              })
            );

            store.dispatch(changeActiveDao({ activeDao: activeDAO }));
            store.dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
            store.dispatch(changeProvider({ provider: provider }));
            store.dispatch(changeAccount({ account: account }));
            localStorage.setItem('jwt', `${res?.data?.jwt}`);
            console.log('member does not exist', res?.data?.member?.member_id);
            connectSocket(res?.data?.member?.member_id);
            // store.dispatch({ type: 'socket/connect' });

            return res;
          })
          .then((res: any) => {
            if (!res?.data?.member?.discord) {
              console.log(res);
              // localStorage.clear()
              navigate('/signup');
            } else if (url === '' || url === '/' || '/check') {
              store.dispatch(changeJwt({ jwt: res?.data?.jwt || '' }));
              store.dispatch(changeProvider({ provider: provider }));
              store.dispatch(changeAccount({ account: account }));
              console.log(provider);
              navigate('/dashboard/1');
            } else {
              navigate(url);
            }
          })
          .catch((err) => {
            console.error(err);

            navigate('/signup');
          });
    } catch (err) {
      // console.log(res);
      console.error(err);
      navigate('/signup');
    }
  };
  useEffect(() => {
    connectWallet();
    const { member_id } = JSON.parse(localStorage.getItem('signUp')!);
    if (member_id) connectSocket(member_id);
    // if (member_id) store.dispatch({ type: 'socket/connect' });
  }, []);

  return (
    <>
      <Loader />
    </>
  );
};

export default ConnectWalletComp;
