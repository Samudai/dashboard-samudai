import { PayloadAction } from '@reduxjs/toolkit';
import initialState from './initialState';

const reducers = {
  toggleAddWidget: (
    state: typeof initialState,
    { payload }: PayloadAction<boolean | undefined>,
  ) => {
    if(payload !== undefined) {
      state.isAddWidget = payload;
    } else {
      state.isAddWidget = !state.isAddWidget;
    }
  },
};

export default reducers;
