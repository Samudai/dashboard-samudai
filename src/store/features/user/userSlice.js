import { createSlice } from '@reduxjs/toolkit';
import {
  fetchData,
  fetchStack,
  fetchProjects,
  fetchTasks,
  fetchJobs,
  fetchDaos,
} from './userAsync';

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    stack: null,
    projects: null,
    tasks: null,
    jobs: null,
    daos: null,
    isAuth: false,
  },
  reducers: {
    userLogout(state) {
      state.data = null;
      state.stack = null;
      state.projects = null;
      state.tasks = null;
      state.jobs = null;
      state.daos = null;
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
    [fetchStack.fulfilled]: (state, { payload }) => {
      state.stack = payload;
    },
    [fetchProjects.fulfilled]: (state, { payload }) => {
      state.projects = payload;
    },
    [fetchTasks.fulfilled]: (state, { payload }) => {
      state.tasks = payload;
    },
    [fetchJobs.fulfilled]: (state, { payload }) => {
      state.jobs = payload;
    },
    [fetchDaos.fulfilled]: (state, { payload }) => {
      state.daos = payload;
    },
    [fetchData.rejected]: (state) => {
      state.data = null;
      state.isAuth = false;
    },
    [fetchStack.rejected]: (state) => {
      state.stack = null;
    },
    [fetchProjects.rejected]: (state) => {
      state.projects = null;
    },
    [fetchTasks.rejected]: (state) => {
      state.tasks = null;
    },
    [fetchJobs.rejected]: (state) => {
      state.jobs = null;
    },
    [fetchDaos.rejected]: (state) => {
      state.daos = null;
    },
  },
});

export const { userLogin, userLogout, userToggleJobs, userTogglePrivate } = userSlice.actions;
export default userSlice.reducer;
