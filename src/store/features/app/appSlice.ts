import { RootState } from './../../store';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import Themes from '@/themes';

export interface AppSliceState {
  theme: Themes;
  sidebarActive: boolean;
}

const initialState: AppSliceState = {
  theme: Themes.DARK,
  sidebarActive: false
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    changeTheme: (state, action: PayloadAction<Themes>) => {
      state.theme = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarActive = !state.sidebarActive;
    },
  },
});

export const selectApp = (state: RootState) => state.app;
export const { changeTheme, toggleSidebar } = appSlice.actions;
export default appSlice.reducer;
