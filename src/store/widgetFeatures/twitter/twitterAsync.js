import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchTwitter = createAsyncThunk(`twitter/fetchTwitter`, async () => {
  const { data } = await axios.get('./mockup/twitter.json');
  return data;
});
