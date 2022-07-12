import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '@store/store';
import { initialState } from './initialState';
import reducers from './reducers';

export const adminLayoutSlice = createSlice({
  name: 'adminWidgets',
  initialState,
  reducers
});

export const selectAdminWidgets = (state: RootState) => state.adminLayout;
export const { setLayout, unsetLayout, toggleWidget } = adminLayoutSlice.actions;
export default adminLayoutSlice.reducer;
