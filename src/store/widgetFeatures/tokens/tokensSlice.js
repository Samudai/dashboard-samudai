import { createSlice } from '@reduxjs/toolkit';
import { fetchTokens } from './tokensAsync';

export const tokensSlice = createSlice({
  name: 'tokens',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearTokensData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchTokens.pending]: (state) => {
      state.loading = true;
    },
    [fetchTokens.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchTokens.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearTokensData } = tokensSlice.actions;
export default tokensSlice.reducer;
