import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProposals = createAsyncThunk(`proposals/fetchProposals`, async () => {
  const { data } = await axios.get('./mockup/proposals.json');
  return data;
});
