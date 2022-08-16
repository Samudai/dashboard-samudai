import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { IProject } from 'types/Project';

export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (id?: number) => {
    const { data } = await axios.get<IProject[]>('/mockup/user/projects.json');
    return data;
  }
);
