import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Web3Provider } from '@ethersproject/providers';
import '@samudai_xyz/gateway-consumer-types';
import { selectJwt, selectProvider } from 'store/features/common/slice';
import store from 'store/store';
import { useTypedSelector } from 'hooks/useStore';
import SignUp from 'pages/sign-up/SignUp';

const useAuth = (providerEth: Web3Provider | null) => {
  const jwt = localStorage.getItem('jwt');
  const localData = localStorage.getItem('signUp');
  const parsedData = !!localData && JSON.parse(localData);
  const member_id = !!parsedData && parsedData.member_id;
  return !!jwt && !!providerEth && !!member_id;
};

const ProtectedRoutes = () => {
  const providerEth: Web3Provider | null = useTypedSelector(selectProvider);
  const isAuth = useAuth(providerEth);
  return isAuth ? <Outlet /> : <SignUp />; // uncomment
  // return <Outlet />;
};

export default ProtectedRoutes;
