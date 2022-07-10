import { PopupsSliceState } from './initialState';

const reducers = {
  toggleAddWidget: (state: PopupsSliceState) => {
    state.isAddWidget = !state.isAddWidget;
  }
}

export default reducers;