import { createAsyncThunk } from '@reduxjs/toolkit';
import { $get } from '@/http/$axios';

export const fetchRequests = createAsyncThunk(`requests/fetchRequests`, async () => {
  const { data } = await $get('./mockup/requests.json');
  return data;
});
