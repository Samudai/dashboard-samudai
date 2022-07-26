import { RootState } from 'store/store';
import { createSlice } from '@reduxjs/toolkit';
import { initialState } from './initialState';
import reducers from './reducers';

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers,
});

export const selectApp = (state: RootState) => state.app;
export const { changeTheme, toggleSidebar, toggleExtendedSidebar } = appSlice.actions;
export default appSlice.reducer;
