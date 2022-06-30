import { createSlice } from '@reduxjs/toolkit';
import { fetchBalance } from './balanceAsync';

export const balanceSlice = createSlice({
  name: 'balance',
  initialState: {
    data: null,
    loading: false,
  },
  reducers: {
    clearBalanceData(state) {
      state.data = null;
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchBalance.pending]: (state) => {
      state.loading = true;
    },
    [fetchBalance.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchBalance.rejected]: (state) => {
      state.loading = false;
      state.data = null;
    },
  },
});
export const { clearBalanceData } = balanceSlice.actions;
export default balanceSlice.reducer;
