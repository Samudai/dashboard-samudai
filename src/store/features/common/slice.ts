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

export const { changeActiveDao } = commonSlice.actions;

export default commonSlice.reducer;
