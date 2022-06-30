import { createSlice } from '@reduxjs/toolkit';

export const testSlice = createSlice({
  name: 'test',
  initialState: {
    work: false,
  },
  reducers: {
    toggleWork(state) {
      state.work = !state.work;
    },
  },
});
export const { toggleWork } = testSlice.actions;
export default testSlice.reducer;
