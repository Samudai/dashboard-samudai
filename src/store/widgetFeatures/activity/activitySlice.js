import { createSlice } from '@reduxjs/toolkit';
import { fetchActivity } from './activityAsync';

export const activitySlice = createSlice({
  name: 'activity',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearActivityData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchActivity.pending]: (state) => {
      state.loading = true;
    },
    [fetchActivity.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchActivity.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearActivityData } = activitySlice.actions;
export default activitySlice.reducer;
