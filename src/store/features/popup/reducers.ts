import { PayloadAction } from '@reduxjs/toolkit';
import initialState from './initialState';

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
};

export default reducers;
