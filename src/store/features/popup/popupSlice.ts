import { RootState } from '@store/store';
import { createSlice } from "@reduxjs/toolkit";
import initialState from "./initialState";
import reducers from "./reducers";

export const popupSlice = createSlice({
  name: "popups",
  initialState,
  reducers
});

export const selectPopups = (state: RootState) => state.popups;
export const { toggleAddWidget, toggleNewProject, toggleActivity } = popupSlice.actions;
export default popupSlice.reducer;