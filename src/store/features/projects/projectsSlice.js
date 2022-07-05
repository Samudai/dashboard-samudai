import { createSlice } from '@reduxjs/toolkit';
import { fetchProjects } from './projectsAsync';

export const userSlice = createSlice({
  name: 'projects',
  initialState: {
    data: null,
    isLoading: false,
  },
  reducers: {},
  extraReducers: {
    [fetchProjects.pending]: (state) => {
      state.isLoading = true;
      state.data = null;
    },
    [fetchProjects.fulfilled]: (state, { payload }) => {
      state.isLoading = false;
      state.data = payload;
    },
    [fetchProjects.rejected]: (state) => {
      state.isLoading = false;
      state.data = null;
    },
  },
});

export const {} = userSlice.actions;
export default userSlice.reducer;
