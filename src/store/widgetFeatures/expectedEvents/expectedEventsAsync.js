import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchEvents = createAsyncThunk(`expectedEvents/fetchEvents`, async () => {
  const { data } = await axios.get('./mockup/expected-events.json');
  return data;
});
