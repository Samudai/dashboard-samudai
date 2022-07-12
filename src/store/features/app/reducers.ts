import Themes from "@/Themes";
import { PayloadAction } from "@reduxjs/toolkit";
import { AppSliceState } from "./initialState";

const reducers = {
  changeTheme: (state: AppSliceState, {payload}: PayloadAction<Themes>) => {
    state.theme = payload;
  },
  toggleSidebar: (state: AppSliceState, { payload }: PayloadAction<boolean | undefined>) => {
    if(!payload) {
      state.sidebarActive = !state.sidebarActive;
    } else {
      state.sidebarActive = payload;
    }
  },
};

export default reducers;