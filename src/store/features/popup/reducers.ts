import { PopupSliceState } from './state';

const reducers = {
  incrementPopup: (state: PopupSliceState) => {
    state.active += 1;
    state.status = "OPEN ALL";
  },
  decrementPopup: (state: PopupSliceState) => {
    state.active -= 1;
    state.status = "OPEN ALL";
  }
};

export default reducers;
