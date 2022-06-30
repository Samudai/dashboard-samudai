import { createSlice } from '@reduxjs/toolkit';
import { fetchContrProfiles } from './contrProfilesAsync';

export const contrProfilesSlice = createSlice({
  name: 'contributorProfiles',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearContrProfilesData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchContrProfiles.pending]: (state) => {
      state.loading = true;
    },
    [fetchContrProfiles.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchContrProfiles.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearContrProfilesData } = contrProfilesSlice.actions;
export default contrProfilesSlice.reducer;
