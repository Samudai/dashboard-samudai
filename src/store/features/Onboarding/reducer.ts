import { PayloadAction } from '@reduxjs/toolkit';
import { CommonSliceState, GuildStatus, discordData } from './state';

const reducers = {
  changeDiscordData: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ discord: discordData }>
  ) => {
    state.discord = { ...payload.discord };
  },
  changeSlectedDiscord: (
    state: CommonSliceState,
    { payload }: PayloadAction<{ selectedDiscord: GuildStatus }>
  ) => {
    state.selectedDiscord = { ...payload.selectedDiscord };
  },
};

export default reducers;
