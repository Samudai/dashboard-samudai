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

export const fetchUser = (dispatch, id = 0) => {
  dispatch(fetchData(id));
  dispatch(fetchStack(id));
  dispatch(fetchProjects(id));
  dispatch(fetchTasks(id));
};
