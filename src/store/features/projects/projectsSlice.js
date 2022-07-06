import { createSlice } from '@reduxjs/toolkit';
import { fetchProjects } from './projectsAsync';

export const userSlice = createSlice({
  name: 'projects',
  initialState: {
    data: [],
    isLoading: false,
  },
  reducers: {},
  extraReducers: {
    [fetchProjects.pending]: (state) => {
      state.isLoading = true;
      state.data = [];
    },
    [fetchProjects.fulfilled]: (state, { payload }) => {
      state.isLoading = false;
      state.data = payload;
    },
    [fetchProjects.rejected]: (state) => {
      state.isLoading = false;
      state.data = [];
    },
  },
});

export default userSlice.reducer;
