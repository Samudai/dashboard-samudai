import { PayloadAction } from '@reduxjs/toolkit';
import initialState from './initialState';

const reducers = {
  toggleAddWidget: (
    state: typeof initialState,
    { payload }: PayloadAction<boolean | undefined>,
  ) => {
    if(!payload) {
      state.isAddWidget = !state.isAddWidget;
    } else {
      state.isAddWidget = payload;
    }
  },
};

export default reducers;
