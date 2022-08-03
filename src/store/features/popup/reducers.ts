import { PayloadAction } from '@reduxjs/toolkit';
import initialState from './initialState';

export type popupStateType = typeof initialState;

interface CreateEditEventPayload {
  data: any;
  type: "create" | "edit" | "none";
}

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
  toggleCreateEditEvent: (state: popupStateType, { payload }: PayloadAction<CreateEditEventPayload>) => {
    state.createEditEvent = payload;
  },
};

export default reducers;
