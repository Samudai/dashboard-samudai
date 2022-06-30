import { createSlice } from '@reduxjs/toolkit';
import { fetchDiscussions } from './discussionsAsync';

export const discussionsSlice = createSlice({
  name: 'discussions',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearDiscussionsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchDiscussions.pending]: (state) => {
      state.loading = true;
    },
    [fetchDiscussions.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchDiscussions.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearDiscussionsData } = discussionsSlice.actions;
export default discussionsSlice.reducer;
