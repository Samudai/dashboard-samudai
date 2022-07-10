import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserSliceState, UserData, UserStack, UserProject, UserTask, UserJob, UserDao } from './userTypes';
import {
  fetchData,
  fetchStack,
  fetchProjects,
  fetchTasks,
  fetchJobs,
  fetchDaos,
} from './userAsync';
import { RootState } from '@store/store';

const initialState = {
  data: null,
  stack: null,
  tasks: [],
  projects: [],
  jobs: [],
  daos: [],
} as UserSliceState;

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    userLogout(state) {
      state.data = null;
      state.stack = null;
      state.tasks = [];
      state.projects = [];
      state.jobs = [];
      state.daos = [];
    },
    userToggleJobs(state) {
      if (state.data) {
        state.data.openForJobs = !state.data.openForJobs;
      }
    },
    userTogglePrivate(state) {
      if (state.data) {
        state.data.private = !state.data.private;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchData.fulfilled, (state, {payload}: PayloadAction<UserData>) => {
      state.data = payload;
    });
    builder.addCase(fetchData.rejected, (state) => {
      state.data = null;
    });

    builder.addCase(fetchStack.fulfilled, (state, {payload}: PayloadAction<UserStack>) => {
      state.stack = payload;
    });
    builder.addCase(fetchStack.rejected, (state) => {
      state.stack = initialState.stack;
    });

    builder.addCase(fetchProjects.fulfilled, (state, { payload }: PayloadAction<UserProject[]>) => {
      state.projects = payload;
    });
    builder.addCase(fetchProjects.rejected, (state) => {
      state.projects = [];
    });

    builder.addCase(fetchTasks.fulfilled, (state, { payload }: PayloadAction<UserTask[]>) => {
      state.tasks = payload;
    });
    builder.addCase(fetchTasks.rejected, (state) => {
      state.tasks = [];
    })

    builder.addCase(fetchJobs.fulfilled, (state, {payload}: PayloadAction<UserJob[]>) => {
      state.jobs = payload;
    });
    builder.addCase(fetchJobs.rejected, (state) => {
      state.jobs = [];
    });

    builder.addCase(fetchDaos.fulfilled, (state, {payload}: PayloadAction<UserDao[]>) => {
      state.daos = payload;
    });
    builder.addCase(fetchDaos.rejected, (state) => {
      state.daos = [];
    });
  }
});

export const selectUser         = (state: RootState) => state.user;
export const selectUserData     = (state: RootState) => state.user.data;
export const selectUserDaos     = (state: RootState) => state.user.daos;
export const selectUserJobs     = (state: RootState) => state.user.jobs;
export const selectUserProjects = (state: RootState) => state.user.projects;
export const selectUserStack    = (state: RootState) => state.user.stack;
export const selectUserTasks    = (state: RootState) => state.user.tasks;
export const { userLogout, userToggleJobs, userTogglePrivate } = userSlice.actions;

export default userSlice.reducer;