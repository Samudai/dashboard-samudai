import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCalendar = createAsyncThunk(`calendar/fetchCalendar`, async () => {
  const { data } = await axios.get('./mockup/calendar.json');
  return data;
});
