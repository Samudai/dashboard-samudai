import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Project } from './projectsTypes';

export const fetchProjects = createAsyncThunk<Project[], number>(
  'projects/fetchProjects',
  async (id?: number) => {
    const { data } = await axios.get<Project[]>('/mockup/projects-board.json');
    return data;
  },
);
