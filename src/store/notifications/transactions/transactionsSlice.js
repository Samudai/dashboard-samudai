import { createSlice } from '@reduxjs/toolkit';
import { fetchTransactions } from './transactionsAsync';

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearTransactionsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchTransactions.pending]: (state) => {
      state.loading = true;
    },
    [fetchTransactions.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchTransactions.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearTransactionsData } = transactionsSlice.actions;
export default transactionsSlice.reducer;
