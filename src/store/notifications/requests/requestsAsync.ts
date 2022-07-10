import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchRequests = createAsyncThunk(`requests/fetchRequests`, async () => {
  const { data } = await axios.get('./mockup/requests.json');
  return data;
});