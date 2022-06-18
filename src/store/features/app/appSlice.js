import { createSlice } from '@reduxjs/toolkit';
import themes from '@/themes';

const themeValues = Object.values(themes);

export const appSlice = createSlice({
  name: 'app',
  initialState: {
    theme: themes.dark,
    sidebarActive: false,
  },
  reducers: {
    changeTheme: (state, { payload }) => {
      if (themeValues.includes(payload)) {
        state.theme = payload;
      }
    },
    toggleSidebar: (state, { payload }) => {
      state.sidebarActive = typeof payload === 'boolean' ? payload : !state.sidebarActive;
    },
  },
});

export const { changeTheme, toggleSidebar } = appSlice.actions;
export default appSlice.reducer;
