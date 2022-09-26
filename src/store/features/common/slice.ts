import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import reducers from './reducer';
import { initialState } from './state';

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers,
});

export const selectActiveDao = (state: RootState) => state.commonReducer.activeDao;
export const selectProvider = (state: RootState) => state.commonReducer.provider;
export const selectAccount = (state: RootState) => state.commonReducer.account;
export const selectJwt = (state: RootState) => state.commonReducer.jwt;
export const selectRoles = (state: RootState) => state.commonReducer.roles;
export const selectProfilePicture = (state: RootState) =>
  state.commonReducer.profilePicture;

export const {
  changeActiveDao,
  changeProvider,
  changeAccount,
  changeJwt,
  changeRoles,
  changeProfilePicture,
} = commonSlice.actions;

export default commonSlice.reducer;
