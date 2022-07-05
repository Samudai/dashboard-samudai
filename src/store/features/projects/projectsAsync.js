import { createAsyncThunk } from '@reduxjs/toolkit';
import { $get } from '@/http/$axios';

export const fetchProjects = createAsyncThunk('projects/fetchProjects', async (id) => {
  const { data } = await $get('/mockup/projects-board.json');
  return data;
});

