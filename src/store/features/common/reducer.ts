import { PayloadAction } from '@reduxjs/toolkit';
import { ethers } from 'ethers';
import { CommonSliceState } from './state';

const reducers = {
  changeActiveDao: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ activeDao: string }>
  ) => {
    state.activeDao = payload.activeDao;
  },
  changeProvider: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ provider: ethers.providers.Web3Provider }>
  ) => {
    state.provider = payload.provider;
  },
  changeAccount: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ account: string }>
  ) => {
    state.account = payload.account;
  },
  changeJwt: (state: CommonSliceState, { payload }: PayloadAction<{ jwt: string }>) => {
    state.jwt = payload.jwt;
  },
  changeRoles: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ roles: string[] }>
  ) => {
    state.roles = payload.roles;
  },
  changeProfilePicture: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ profilePicture: string }>
  ) => {
    state.profilePicture = payload.profilePicture;
  },
};

export default reducers;
