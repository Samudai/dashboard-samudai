import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchBlogs = createAsyncThunk(`blogs/fetchBlogs`, async () => {
  const { data } = await axios.get('./mockup/blogs.json');
  return data;
});
