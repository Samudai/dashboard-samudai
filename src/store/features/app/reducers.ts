import Themes from "root/Themes";
import { PayloadAction } from "@reduxjs/toolkit";
import { AppSliceState } from "./initialState";

const reducers = {
  changeTheme: (state: AppSliceState, {payload}: PayloadAction<Themes>) => {
    state.theme = payload;
  },
  toggleSidebar: (state: AppSliceState, { payload }: PayloadAction<boolean | undefined>) => {
    if(payload !== undefined) {
      state.sidebarActive = payload;
    } else {
      state.sidebarActive = !state.sidebarActive;
    }
  },
};

export default reducers;