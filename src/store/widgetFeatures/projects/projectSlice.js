import { createSlice } from "@reduxjs/toolkit"
import { fetchProjects } from "./projectAsync";

export const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    type: null,
    items: [],
    loading: false,
  },
  reducers: {
    clearProjectItems(state) {
      state.type = null;
      state.items = [];
      state.loading = false;
    }
  },
  extraReducers: {
    [fetchProjects.pending]: (state) => {
      state.loading = true;
    },
    [fetchProjects.fulfilled]: (state, { payload }) => {
      state.loading = false;
      state.type = payload.type;
      state.items = payload.items;
    },
    [fetchProjects.rejected]: (state) => {
      state.loading = false;
      state.items = [];
      state.type = null;
    },
  }
});
export const { clearProjectItems } = projectsSlice.actions;
export default projectsSlice.reducer;