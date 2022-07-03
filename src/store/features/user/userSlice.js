import { createSlice } from '@reduxjs/toolkit';
import { fetchData, fetchStack, fetchProjects, fetchTasks } from './userAsync';

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    stack: null,
    projects: null,
    tasks: null,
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
    },
  },
  extraReducers: {
    [fetchData.fulfilled]: (state, { payload }) => {
      state.data = payload;
      state.isAuth = true;
    },
    [fetchData.rejected]: (state) => {
      state.data = null;
      state.isAuth = false;
    },
    [fetchStack.fulfilled]: (state, { payload }) => {
      state.stack = payload;
    },
    [fetchStack.rejected]: (state) => {
      state.stack = null;
    },
    [fetchProjects.fulfilled]: (state, { payload }) => {
      state.projects = payload;
    },
    [fetchProjects.rejected]: (state) => {
      state.projects = null;
    },
    [fetchTasks.fulfilled]: (state, { payload }) => {
      state.tasks = payload;
    },
    [fetchTasks.rejected]: (state) => {
      state.tasks = null;
    }
  },
});

export const { userLogin, userLogout, userToggleJobs, userTogglePrivate } = userSlice.actions;
export default userSlice.reducer;
