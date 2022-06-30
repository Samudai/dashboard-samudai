import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProposals = createAsyncThunk(`chart/fetchProposals`, async () => {
  const { data } = await axios.get('./mockup/proposals.json');
  return data;
});
