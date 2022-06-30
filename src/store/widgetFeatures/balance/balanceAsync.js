import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchBalance = createAsyncThunk(`balance/fetchBalance`, async () => {
  const { data } = await axios.get('./mockup/balance.json');
  return data;
});
