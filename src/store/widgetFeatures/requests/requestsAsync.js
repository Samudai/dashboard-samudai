import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchRequests = createAsyncThunk(`requests/fetchRequests`, async () => {
  const { data } = await axios.get('./mockup/requests.json');
  return data;
});
