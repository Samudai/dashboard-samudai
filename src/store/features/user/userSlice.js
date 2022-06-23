import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    data: {},
    isAuth: false
  },
  reducers: {
    userLogin(state, payload) {
      state.data = payload;
      state.isAuth = true;
    },
    userLogout(state) {
      state.data = {};
      state.isAuth = false;
    }
  }
});

export const { userLogin, userLogout } = userSlice.actions;
export default userSlice.reducer;