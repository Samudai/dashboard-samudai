import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockup_authUser as data } from 'root/mockup/users';

export const fetchUser = createAsyncThunk('user/fetchUser', async () => {
  return data;
});
