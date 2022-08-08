import axios from 'axios';
import { IUser } from './types';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk('user/fetchUser', async () => {
  const { data } = await axios.get<IUser>('/mockup/user/user.json');
  return data;
});