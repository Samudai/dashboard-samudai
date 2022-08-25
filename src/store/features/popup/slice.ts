import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import initialState from './state';
import reducers from './reducers';

export const popupSlice = createSlice({
  name: 'popups',
  initialState,
  reducers,
});

export const selectPopups = (state: RootState) => state.popups;
export const selectCEEvent = (state: RootState) => state.popups.createEditEvent;

export const {
  toggleAddWidget,
  toggleNewProject,
  toggleActivity,
  toggleCreateEditEvent,
  toggleProjectInvite,
  toggleDiscordRole,
  toggleDeleteView,
  toggleProposalsPopup,
  toggleAddProvider,
  toggleAddWallet,
  toggleEventInfo,
  toggleEventCreate,
  toggleEvents,
  toggleClanAddMember
} = popupSlice.actions;

export default popupSlice.reducer;
