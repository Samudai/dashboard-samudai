import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchTransactions = createAsyncThunk(`transactions/fetchTransactions`, async () => {
  const { data } = await axios.get('./mockup/transactions.json');
  return data;
});
