import { TypeOf } from 'types/index';
import { PayloadAction } from '@reduxjs/toolkit';
import initialState from './state';
import { DeleteViewType } from './types';

type CEEventPayload = TypeOf<typeof initialState, 'createEditEvent'>;

export type popupStateType = typeof initialState;

const reducers = {
  toggleAddWidget: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.isAddWidget = payload;
  },
  toggleNewProject: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.newProject = payload;
  },
  toggleActivity: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.activity = payload;
  },
  toggleCreateEditEvent: (state: popupStateType, { payload }: PayloadAction<CEEventPayload>) => {
    state.createEditEvent = payload;
  },
  toggleProjectInvite: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.projectInvite = payload;
  },
  toggleDiscordRole: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.discordRole = payload;
  },
  toggleDeleteView: (state: popupStateType, { payload }: PayloadAction<DeleteViewType>) => {
    state.deleteView = payload;
  },
  toggleProposalsPopup: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.proposals = payload;
  },
  toggleAddProvider: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.addProvider = payload;
  },
  toggleAddWallet: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.addWallet = payload;
  },
  toggleEventInfo: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.eventInfo = payload;
  },
  toggleEvents: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.events = payload;
  },
  toggleEventCreate: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.eventCreate = payload;
  },
  toggleClanAddMember: (state: popupStateType, { payload }: PayloadAction<boolean>) => {
    state.clanAddMember = payload;
  }
};

export default reducers;
