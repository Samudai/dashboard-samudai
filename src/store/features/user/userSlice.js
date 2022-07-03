import { createSlice } from '@reduxjs/toolkit';
import { fetchUser } from './userAsync';

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    isAuth: false,
  },
  reducers: {
    userLogin(state, action) {
      state.data = action.payload;
      state.isAuth = true;
    },
    userLogout(state) {
      state.data = {};
      state.isAuth = false;
    },
    userToggleJobs(state) {
      state.data.openForJobs = !state.data.openForJobs;
    },
    userTogglePrivate(state) {
      state.data.private = !state.data.private;
    }
  },
  extraReducers: {
    [fetchUser.fulfilled]: (state, { payload }) => {
      state.data = payload;
      state.isAuth = true;
    },
    [fetchUser.rejected]: (state) => {
      state.data = null;
      state.isAuth = false;
    },
  },
});

export const { userLogin, userLogout, userToggleJobs, userTogglePrivate } = userSlice.actions;
export default userSlice.reducer;
