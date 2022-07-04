import { createAsyncThunk } from '@reduxjs/toolkit';
import { $get } from '@/http/$axios';

export const fetchData = createAsyncThunk('user/fetchUser', async (id) => {
  const { data } = await $get('./mockup/user/data.json');
  return data;
});

export const fetchStack = createAsyncThunk('user/fetchStack', async (id) => {
  const { data } = await $get('./mockup/user/stack.json');
  return data;
});

export const fetchProjects = createAsyncThunk('user/fetchProjects', async (id) => {
  const { data } = await $get('./mockup/user/projects.json');
  return data;
});

export const fetchTasks = createAsyncThunk('user/fetchTasks', async (id) => {
  const { data } = await $get('./mockup/user/tasks.json');
  return data;
});

export const fetchJobs = createAsyncThunk('user/fetchJobs', async ({ _limit = 2 }) => {
  const { data } = await $get('./mockup/jobs.json');
  return data.slice(0, _limit);
});

export const fetchDaos = createAsyncThunk('user/fetchDaos', async (id) => {
  const { data } = await $get('./mockup/user/favoriteDao.json');
  return data;
});

export const fetchUser = (dispatch) => {
  dispatch(fetchData());
  dispatch(fetchStack());
  dispatch(fetchProjects());
  dispatch(fetchTasks());
  dispatch(fetchJobs({ _limit: 2 }));
  dispatch(fetchDaos());
};
