import axios from 'axios';
import store from 'store/store';

export const getMemberId = () => {
  const localData = localStorage.getItem('signUp');
  const localDataParse = JSON.parse(localData!);
  return localDataParse?.member_id;
};

export const getMemberfromAddress = async (walletAddress: string) => {
  const res = await axios.post(
    `${process.env.REACT_APP_GATEWAY}api/member/fetch`,
    {
      type: 'wallet_address',
      value: walletAddress,
    },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('jwt')}`,
        daoid: store.getState().commonReducer.activeDao,
      },
    }
  );
  return res.data;
};

export const getMemberIdfromAddress = async (walletAddress: string) => {
  const member = await getMemberfromAddress(walletAddress);
  return member.data.member_id;
};

export const numFormatter = (num: number) => {
  if (num > 999 && num < 1000000) {
    return (num / 1000).toFixed(1) + 'K'; // convert to K for number from > 1000 < 1 million
  } else if (num > 1000000) {
    return (num / 1000000).toFixed(1) + 'M'; // convert to M for number from > 1 million
  } else if (num < 900) {
    return Math.round(num * 10) / 10; // if value < 1000, nothing to do
  }
};

export const walletFormatter = (address: number) => {
  return `${address}`.slice(0, 6) + '...' + `${address}`.slice(-4);
};

