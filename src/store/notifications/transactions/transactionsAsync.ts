import axios from 'axios';
import { TransactionData } from './transactionsTypes';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTransactions = createAsyncThunk(
  `transactions/fetchTransactions`,
  async () => {
    const { data } = await axios.get<TransactionData[]>('./mockup/transactions.json');
    return data;
  },
);
