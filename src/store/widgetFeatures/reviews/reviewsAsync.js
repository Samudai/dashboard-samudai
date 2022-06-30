import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchReviews = createAsyncThunk(`reviews/fetchReviews`, async () => {
  const { data } = await axios.get('./mockup/reviews.json');
  return data;
});
