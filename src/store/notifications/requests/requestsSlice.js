import { createSlice } from '@reduxjs/toolkit';
import { fetchRequests } from './requestsAsync';

export const requestsSlice = createSlice({
  name: 'requests',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearRequestsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchRequests.pending]: (state) => {
      state.loading = true;
    },
    [fetchRequests.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchRequests.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearRequestsData } = requestsSlice.actions;
export default requestsSlice.reducer;
