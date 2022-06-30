import { createSlice } from '@reduxjs/toolkit';
import { fetchCalendar } from './calendarAsync';

export const calendarSlice = createSlice({
  name: 'calendar',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearCalendarData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchCalendar.pending]: (state) => {
      state.loading = true;
    },
    [fetchCalendar.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchCalendar.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearCalendarData } = calendarSlice.actions;
export default calendarSlice.reducer;
