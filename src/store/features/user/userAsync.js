import { createAsyncThunk } from '@reduxjs/toolkit';
import { $get } from '@/http/$axios';

export const fetchUser = createAsyncThunk('user/fetchUser', async () => {
  const { data } = await $get('./mockup/user.json');
  return data;
});
