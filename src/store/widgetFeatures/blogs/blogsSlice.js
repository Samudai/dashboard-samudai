import { createSlice } from '@reduxjs/toolkit';
import { fetchBlogs } from './blogsAsync';

export const blogsSlice = createSlice({
  name: 'blogs',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearBlogsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchBlogs.pending]: (state) => {
      state.loading = true;
    },
    [fetchBlogs.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchBlogs.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearBlogsData } = blogsSlice.actions;
export default blogsSlice.reducer;
