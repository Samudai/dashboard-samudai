import { createSlice } from '@reduxjs/toolkit';
import { fetchChart } from './chartAsync';

export const chartSlice = createSlice({
  name: 'chart',
  initialState: {
    data: [],
    loading: false,
  },
  reducers: {
    clearChartData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: {
    [fetchChart.pending]: (state) => {
      state.loading = true;
    },
    [fetchChart.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.data = payload;
    },
    [fetchChart.rejected]: (state) => {
      state.loading = false;
      state.data = [];
    },
  },
});
export const { clearChartData } = chartSlice.actions;
export default chartSlice.reducer;
