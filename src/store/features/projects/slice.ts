import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import { fetchProjects } from './async';
import { IProject, ITask } from 'utils/types/Project';

// Temp slice

type UpdateItemType = {
  project_id: string;
  task: ITask;
};

export interface ProjectsSliceState {
  data: IProject[];
  isLoading: boolean;
}

const initialState: ProjectsSliceState = {
  data: [],
  isLoading: false,
};

export const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    updateItem: (
      state: ProjectsSliceState,
      { payload }: PayloadAction<UpdateItemType>
    ) => {
      state.data = state.data.map((project) => {
        if (project.id === payload.project_id) {
          project.tasks = project.tasks.map((task) => {
            if (task.id === payload.task.id) {
              return payload.task;
            }
            return task;
          });
        }
        return project;
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProjects.pending, (state) => {
      state.isLoading = true;
      state.data = [];
    });
    builder.addCase(fetchProjects.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchProjects.rejected, (state) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

export const selectProjectById = (id: string) => (state: RootState) =>
  state.projects.data.find((project) => project.id === id);
export const selectProjects = (state: RootState) => state.projects;
export const { updateItem } = projectsSlice.actions;
export default projectsSlice.reducer;
