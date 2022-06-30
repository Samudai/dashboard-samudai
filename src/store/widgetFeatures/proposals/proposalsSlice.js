import { createSlice } from '@reduxjs/toolkit';
import { fetchProposals } from './proposalsAsync';

export const proposalsSlice = createSlice({
  name: 'proposals',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearProposalsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchProposals.pending]: (state) => {
      state.loading = true;
    },
    [fetchProposals.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchProposals.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearProposalsData } = proposalsSlice.actions;
export default proposalsSlice.reducer;
