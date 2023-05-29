import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import reducers from './reducer';
import { initialState } from './state';

export const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers,
});

export const selectDiscord = (state: RootState) => state.onboardingReducer.discord;
export const selectSelectedDiscord = (state: RootState) =>
  state.onboardingReducer.selectedDiscord;
export const selectTrialDashboard = (state: RootState) => state.onboardingReducer.trialDashboard;

export const {
  changeDiscordData,
  changeSlectedDiscord,
  changeTrailDashboard
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
