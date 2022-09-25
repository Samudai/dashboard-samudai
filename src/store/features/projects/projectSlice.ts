import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { Project } from '@samudai_xyz/gateway-consumer-types';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { IProject } from 'root/@types/Project';
import { RootState } from 'store/store';

const initialState: ProjectResponse[] = [] as ProjectResponse[];

export const projectSlice = createSlice({
  name: 'projectSlice',
  initialState,
  reducers: {
    addSingleProject: (state, action: PayloadAction<Project>) => {
      state.push(action.payload);
    },
    addProjects: (state, action: PayloadAction<ProjectResponse[]>) => {
      state.push(...action.payload);
    },
  },
});

export const projectsList = (state: RootState) => state.projects;

export const { addSingleProject, addProjects } = projectSlice.actions;

export default projectSlice.reducer;
