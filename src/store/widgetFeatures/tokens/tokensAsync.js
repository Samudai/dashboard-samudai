import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchTokens = createAsyncThunk(`tokens/fetchTokens`, async () => {
  const { data } = await axios.get('./mockup/tokens.json');
  return data;
});
