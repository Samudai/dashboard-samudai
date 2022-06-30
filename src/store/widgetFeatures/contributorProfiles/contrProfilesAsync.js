import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchContrProfiles = createAsyncThunk(`contributorProfiles/fetchContrProfiles`, async () => {
  const { data } = await axios.get('./mockup/contributor-profiles.json');
  return data;
});
