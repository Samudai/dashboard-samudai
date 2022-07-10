import axios from 'axios';
import { dispatchType } from '@hooks/useStore';
import { UserData, UserStack, UserProject, UserTask, UserJob, UserDao } from './userTypes';
import { createAsyncThunk } from '@reduxjs/toolkit';

interface IFetchJobs {
  id?: number;
  limit?: number;
}

export const fetchData = createAsyncThunk('user/fetchUser', async (id?: number) => {
  const { data } = await axios.get<UserData>('/mockup/user/data.json');
  return data;
});

export const fetchStack = createAsyncThunk('user/fetchStack', async (id?: number) => {
  const { data } = await axios.get<UserStack>('/mockup/user/stack.json');
  return data;
});

export const fetchProjects = createAsyncThunk('user/fetchProjects', async (id?: number) => {
  const { data } = await axios.get<UserProject[]>('/mockup/user/projects.json');
  return data;
});

export const fetchTasks = createAsyncThunk('user/fetchTasks', async (id?: number) => {
  const { data } = await axios.get<UserTask[]>('/mockup/user/tasks.json');
  return data;
});

export const fetchJobs = createAsyncThunk(
  'user/fetchJobs',
  async ({ id, limit = 2 }: IFetchJobs) => {
    const { data } = await axios.get<UserJob[]>('/mockup/jobs.json');
    return data.slice(0, limit);
  },
);

export const fetchDaos = createAsyncThunk('user/fetchDaos', async (id?: number) => {
  const { data } = await axios.get<UserDao[]>('/mockup/user/favoriteDao.json');
  return data;
});

export const fetchUser = (dispatch: dispatchType) => {
  dispatch(fetchData());
  dispatch(fetchStack());
  dispatch(fetchProjects());
  dispatch(fetchTasks());
  dispatch(fetchJobs({ limit: 2 }));
  dispatch(fetchDaos());
};
