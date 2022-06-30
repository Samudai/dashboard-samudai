import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchDiscussions = createAsyncThunk(`discussions/fetchDiscussions`, async () => {
  const { data } = await axios.get('./mockup/discussions.json');
  return data;
});
