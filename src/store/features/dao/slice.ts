import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import reducers from './reducers';
import initialState from './state';

export const daoSlice = createSlice({
  name: 'dao',
  initialState,
  reducers,
});

// Selectors
export const selectDao = (state: RootState) => state.dao;
export const selectDaoViews = (state: RootState) => state.dao.views;
export const selectDaoViewActive = (state: RootState) =>
  state.dao.views.find((view) => view.id === state.dao.activeViewId)!;

// Actions
export const {
  addView,
  removeView,
  changeActiveView,
  toggleActiveView,
  toggleActiveWidget,
  togglePrivateView,
  updateLayoutView
} = daoSlice.actions;

export default daoSlice.reducer;
