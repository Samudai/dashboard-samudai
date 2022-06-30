import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchChart = createAsyncThunk(`chart/fetchChart`, async (count = 7) => {
  const { data } = await axios.get('./mockup/chart.json');
  return data.slice(0, count);
});
