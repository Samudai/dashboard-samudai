import { RootState } from '@store/store';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TransactionData, TransactionSliceState } from './transactionsTypes';
import { fetchTransactions } from './transactionsAsync';

const initialState = {
  data: [],
  loading: false,
} as TransactionSliceState;

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    clearTransactionsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTransactions.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      fetchTransactions.fulfilled,
      (state, { payload }: PayloadAction<TransactionData[]>) => {
        state.data = payload;
        state.loading = false;
      },
    );
    builder.addCase(fetchTransactions.rejected, (state) => {
      state.data = [];
      state.loading = false;
    });
  },
});

export const selectNotificationTransaction = (state: RootState) => state.notifications.transactions;
export const { clearTransactionsData } = transactionsSlice.actions;
export default transactionsSlice.reducer;
