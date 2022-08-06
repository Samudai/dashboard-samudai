import { popupStateType } from './reducers';

export const getStatusPopup = (state: popupStateType) => {
  const excludes = ['isAddWidget'];
  for (let [name, value] of Object.entries(state)) {
    if (typeof value === 'object') {
      if (value.active) {
        return true;
      }
    } else {
      if (value && !excludes.includes(name)) {
        return true;
      }
    }
  }
  return false;
};
