import { createSlice } from '@reduxjs/toolkit';
import { fetchEvents } from './expectedEventsAsync';

export const expectedEventsSlice = createSlice({
  name: 'expectedEvents',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearEventsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchEvents.pending]: (state) => {
      state.loading = true;
    },
    [fetchEvents.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchEvents.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearEventsData } = expectedEventsSlice.actions;
export default expectedEventsSlice.reducer;
