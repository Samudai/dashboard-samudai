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
