import { createAsyncThunk } from '@reduxjs/toolkit';
import { $get } from '@/http/$axios';

export const fetchTransactions = createAsyncThunk(
  `transactions/fetchTransactions`,
  async () => {
    const { data } = await $get('./mockup/transactions.json');
    return data;
  },
);
