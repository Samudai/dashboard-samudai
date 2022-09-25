import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import reducers from './reducer';
import { initialState } from './state';

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers,
});

export const selectActiveDao = (state: RootState) => state.common.activeDao;
export const selectProvider = (state: RootState) => state.common.provider;
export const selectAccount = (state: RootState) => state.common.account;
export const selectJwt = (state: RootState) => state.common.jwt;
export const selectRoles = (state: RootState) => state.common.roles;

export const { changeActiveDao, changeProvider, changeAccount, changeJwt, changeRoles } =
  commonSlice.actions;

export default commonSlice.reducer;
