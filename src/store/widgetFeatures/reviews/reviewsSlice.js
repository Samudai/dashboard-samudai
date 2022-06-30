import { createSlice } from '@reduxjs/toolkit';
import { fetchReviews } from './reviewsAsync';

export const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearReviewsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchReviews.pending]: (state) => {
      state.loading = true;
    },
    [fetchReviews.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchReviews.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearReviewsData } = reviewsSlice.actions;
export default reviewsSlice.reducer;
