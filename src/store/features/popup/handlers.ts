import { popupStateType } from './reducers';

export const getStatusPopup = (state: popupStateType) => {
  const excludes = [
    'isAddWidget'
  ];
  for (let [name, value] of Object.entries(state)) {
    if (!excludes.includes(name) && value) {
      return true;
    }
  }
  return false;
};
