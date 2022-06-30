import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchActivity = createAsyncThunk(`activity/fetchActivity`, async () => {
  const { data } = await axios.get('./mockup/activity.json');
  return data;
});
