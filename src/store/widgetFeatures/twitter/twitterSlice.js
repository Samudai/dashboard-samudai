import { createSlice } from '@reduxjs/toolkit';
import { fetchTwitter } from './twitterAsync';

export const twitterSlice = createSlice({
  name: 'twitter',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearTwitterData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchTwitter.pending]: (state) => {
      state.loading = true;
    },
    [fetchTwitter.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchTwitter.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearTwitterData } = twitterSlice.actions;
export default twitterSlice.reducer;
