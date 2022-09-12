import { PayloadAction } from '@reduxjs/toolkit';
import { CommonSliceState } from './state';

const reducers = {
  changeActiveDao: (
    state: CommonSliceState,
    { payload }: PayloadAction<CommonSliceState>
  ) => {
    state.activeDao = payload.activeDao;
  },
};

export default reducers;
