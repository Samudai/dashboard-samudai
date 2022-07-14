import { RootState } from '@store/store';
import { Project } from './projectsTypes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProjects } from './projectsAsync';

export interface ProjectsSliceState {
  data: Project[];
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
    setProjects(state: ProjectsSliceState, { payload }: PayloadAction<Project[]>) {
      state.data = payload;
    },
    changeProject(state: ProjectsSliceState, { payload }: PayloadAction<Project>) {
      state.data = state.data.map((project) => {
        if (project.id === payload.id) {
          return payload;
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

export const selectProjectById = (id: number) => (state: RootState) =>
  state.projects.data.find((project) => project.id === id);
export const selectProjects = (state: RootState) => state.projects;
export const { setProjects, changeProject } = projectsSlice.actions;
export default projectsSlice.reducer;
